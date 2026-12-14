"""Local, single-showcase server. Each run is one batched inferd session."""
import base64
import json
import math
import os
from pathlib import Path
import secrets
import struct
import subprocess
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from tokenizers import Tokenizer
from build import CACHE, METAL, RUNNER, ROOT, build

MODEL = Path(os.environ.get("ATLAS_MODEL", "~/models/Qwen4-35B-A3B-4bit")).expanduser().resolve()
HOST = "127.0.0.1"
PORT = int(os.environ.get("ATLAS_PORT", 4174))
KEY = secrets.token_hex(24)
LOCK = threading.Lock()
MEMORY = struct.Struct("<4Q")
memory = None


def read_memory(fd):
    global memory
    with os.fdopen(fd, "rb") as pipe:
        while raw := pipe.read(MEMORY.size):
            if len(raw) != MEMORY.size:
                break
            total, used, footprint, metal = MEMORY.unpack(raw)
            memory = (time.monotonic(), dict(total=total, used=used, footprint=footprint, metal=metal))



FRAME = struct.Struct(f"<21i2720s{42*2048*2}s")
ROUTE = struct.Struct("<8i9f")
ROLES = ["Engineer", "Scientist", "Designer", "Strategist"]
FOCUS = ["implementation and hardware", "scientific evidence and experiments",
         "human experience and accessibility", "risks, resources and priorities"]


def manifest(path):
    config = json.loads((path / "config.json").read_text())
    if config["model_type"] != "qwen4_moe" or config["quantization"]["bits"] != 4:
        raise ValueError("Expected MLX Qwen4-35B-A3B-4bit")
    tensors = {}
    for shard in path.glob("model-*.safetensors"):
        with shard.open("rb") as f:
            header = json.loads(f.read(struct.unpack("<Q", f.read(8))[0]))
        for name, info in header.items():
            if name == "__metadata__" or name.endswith((".scales", ".biases")):
                continue
            shape = info["shape"]
            if info["dtype"] == "U32":
                shape[-1] *= 8
            group = "fixed"
            if name.startswith("model.vision_tower."):
                group = "vision"
            elif ".switch_mlp." in name:
                group = "expert"
            elif ".ngram_embedding." in name:
                group = "ngram"
            elif name == "model.embed_tokens.weight":
                group = "embedding"
            tensors[name] = dict(shape=shape, group=group)
    counts = {g: sum(math.prod(t["shape"]) for t in tensors.values() if t["group"] == g)
              for g in ("fixed", "vision", "expert", "ngram", "embedding")}
    if sum(counts.values()) != 55964573296 or counts["expert"] != 10240 * 3145728:
        raise ValueError(f"Unexpected checkpoint layout {counts}")
    return dict(model=path.name, tensors=tensors, counts=counts)


def wrap(message):
    return tokenizer.encode("<|im_start|>user\n" + message +
                            "<|im_end|>\n<|im_start|>assistant\n<think></think>",
                            add_special_tokens=False).ids


def batch(prompts, limit, emit, phase):
    inputs = [tokenizer.encode(p).ids if phase == "preview" else wrap(p) for p in prompts]
    if any(len(p) + limit > 4096 for p in inputs):
        raise ValueError("Prompt too long. Shorten the brief or reduce the output length.")
    emit(phase=phase, prompts=prompts, lengths=list(map(len, inputs)))
    lines = [f"{len(inputs)} {limit}"] + [f"{len(p)} " + " ".join(map(str, p)) for p in inputs]
    engine.stdin.write(("\n".join(lines) + "\n").encode())
    engine.stdin.flush()
    active = set(range(len(inputs)))
    outputs = [[] for _ in inputs]
    start = time.monotonic()
    while active:
        raw = engine.stdout.read(FRAME.size)
        if len(raw) != FRAME.size:
            raise RuntimeError("Metal runner stopped. Check terminal output and restart.")
        i, pos, token, predicted, done, *rest = FRAME.unpack(raw)
        vectors = rest.pop()
        routes = rest.pop()
        if (i not in active or not 0 <= pos < len(inputs[i]) or inputs[i][pos] != token
                or (predicted >= 0) != (pos == len(inputs[i]) - 1)):
            raise RuntimeError("Unexpected agent or input position")
        for row in ROUTE.iter_unpack(routes):
            if (len(set(row[:8])) != 8 or min(row[:8]) < 0 or max(row[:8]) >= 256 or
                    not abs(sum(row[8:16]) - 1) < .001 or min(row[8:16]) < 0 or not 0 <= row[16] <= 1):
                raise RuntimeError("Invalid router output")
        if predicted >= 0 and predicted not in (248044, 248046):
            outputs[i].append(predicted)
            inputs[i].append(predicted)
        if done:
            active.remove(i)
        emit(agent=i, pos=pos, token=token, text=tokenizer.decode([token], skip_special_tokens=False),
             prediction=tokenizer.decode([predicted], skip_special_tokens=False) if predicted >= 0 else None,
             vectors=base64.b64encode(vectors).decode(),
             predicted=predicted, done=done, output=tokenizer.decode(outputs[i]),
             elapsed=time.monotonic()-start, lookups=rest, routes=base64.b64encode(routes).decode())
    return [tokenizer.decode(ids) for ids in outputs]


class Handler(BaseHTTPRequestHandler):
    def log_request(self, code="-", size="-"):
        if self.path != "/memory.json":
            super().log_request(code, size)

    def headers_for(self, mime):
        self.send_response(200)
        self.send_header("Content-Type", mime)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Security-Policy", "default-src 'self'; font-src 'self' data:; frame-ancestors 'none'; style-src 'self' 'unsafe-inline'")
        self.end_headers()

    def do_GET(self):
        if self.headers.get("Host") != f"{HOST}:{PORT}":
            return self.send_error(403)
        files = {"/": ("index.html", "text/html; charset=utf-8"),
                 "/live.js": ("live.js", "text/javascript"), "/style.css": ("style.css", "text/css")}
        if self.path == "/memory.json":
            if self.headers.get("X-Atlas-Session") != KEY:
                return self.send_error(403)
            sample = memory
            self.headers_for("application/json")
            return self.wfile.write(json.dumps(sample[1] if sample and time.monotonic()-sample[0] < 4 else None).encode())
        if self.path in ("/qwen.png", "/inferd.svg"):
            self.headers_for("image/png" if self.path.endswith("png") else "image/svg+xml")
            return self.wfile.write((ROOT / "showcase" / self.path[1:]).read_bytes())
        if self.path == "/preview.json":
            self.headers_for("application/json")
            return self.wfile.write(json.dumps(preview[-1]).encode())
        if self.path == "/manifest.json":
            self.headers_for("application/json")
            return self.wfile.write(json.dumps(inventory).encode())
        if self.path not in files:
            return self.send_error(404)
        name, mime = files[self.path]
        self.headers_for(mime)
        self.wfile.write(((ROOT / "showcase" if name == "index.html" else CACHE) / name).read_bytes().replace(b"SESSION_KEY", KEY.encode()))

    def do_POST(self):
        if (self.path != "/run" or self.headers.get("Host") != f"{HOST}:{PORT}" or
                self.headers.get("X-Atlas-Session") != KEY or
                self.headers.get("Origin") not in (None, f"http://{HOST}:{PORT}")):
            return self.send_error(403)
        if not LOCK.acquire(False):
            return self.send_error(409, "A batch is already running")
        connected = True

        def emit(**event):
            nonlocal connected
            if connected:
                try:
                    self.wfile.write((json.dumps(event) + "\n").encode())
                except OSError:
                    connected = False  # Drain the current batch to preserve framing.

        try:
            self.headers_for("application/x-ndjson")
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 8192:
                raise ValueError("Invalid brief length")
            req = json.loads(self.rfile.read(size))
            brief, n, limit = req["brief"].strip(), int(req["agents"]), int(req["limit"])
            if not brief or not 1 <= n <= 4 or not 1 <= limit <= 2048:
                raise ValueError("Supply a brief, 1–4 agents and 1–2048 output tokens.")
            style = " in at most 60 words" if limit <= 128 else ""
            prompts = [f"You are the {role}. Focus on {focus}. Give one concrete proposal{style}.\n{brief}"
                       for role, focus in zip(ROLES[:n], FOCUS)]
            answers = batch(prompts, limit, emit, "team")
            if connected and n > 1 and req.get("synthesize"):
                # Reserve room for each agent even when earlier answers run long.
                excerpts = [tokenizer.decode(tokenizer.encode(a).ids[:min(1024, max(320, limit)) // n]) for a in answers]
                notes = "\n".join(f"{r}: {a}" for r, a in zip(ROLES, excerpts))
                prompt = f"Combine these proposals into one concrete recommendation{style}.\n"
                batch([prompt + notes],
                      limit, emit, "lead")
            emit(complete=True)
        except Exception as exc:
            emit(error=str(exc))
        finally:
            LOCK.release()


if __name__ == "__main__":
    inventory = manifest(MODEL)
    tokenizer = Tokenizer.from_file(str(MODEL / "tokenizer.json"))
    with ThreadingHTTPServer((HOST, PORT), Handler) as server:
        subprocess.run(["node", "showcase/bundle.mjs"], cwd=ROOT, check=True)
        build()
        print("Loading Qwen4 on Metal…", flush=True)
        reader, writer = os.pipe()
        engine = subprocess.Popen([RUNNER, MODEL], cwd=METAL, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                                  pass_fds=(writer,), start_new_session=True, env={"ATLAS_MEMORY_FD": str(writer), "HOME": str(Path.home()), "PATH": os.defpath, "PLE_SSD": "1"})
        os.close(writer)
        threading.Thread(target=read_memory, args=(reader,), daemon=True).start()
        try:
            if engine.stdout.readline() != b"ready\n":
                raise SystemExit("Could not initialise inferd")
            preview = []
            batch(["The quick brown fox"], 1, lambda **e: preview.append(e), "preview")
            print(f"Atlas ready at http://{HOST}:{PORT}", flush=True)
            server.serve_forever()
        except KeyboardInterrupt:
            pass
        finally:
            engine.terminate()
            engine.wait()
