"""Compile a private inferd Metal adapter without editing the source checkout."""
from pathlib import Path
import os
import subprocess

ROOT = Path(__file__).resolve().parents[1]
METAL = Path(os.environ.get("INFERD_METAL", ROOT.parent / "inferd/backends/metal")).resolve()
CACHE = ROOT / ".cache/showcase"
RUNNER = CACHE / "atlas"


def build():
    src = METAL / "src"
    if not (METAL / "build/core.metallib").exists():
        raise SystemExit(f"Build inferd first in {METAL} with ./build.sh")
    CACHE.mkdir(parents=True, exist_ok=True)
    header = (src / "qwen35.h").read_text()
    # Keep each layer's router outputs in place. Capture embedding, attention
    # inputs and final mix with inferd's existing GPU copy in the same step.
    for key, value in [
        ("BufRef x, xn, tmp,", """BufRef atlas_vectors;
  void atlas_vector(Enc& e, BufRef source, int stage, int rows) {
    const uint32_t count = rows * cfg.hidden / 8;
    auto target = atlas_vectors.at(size_t(stage) * max_tokens * cfg.hidden * 2);
    e.k("copy_u4").buf(0, source).buf(1, target).args(2, count);
    e.threads(S3(count), S3(256));
  }
  BufRef x, xn, tmp,"""),
        ("xn = g.alloc((size_t)B * H * 2);", """xn = g.alloc((size_t)B * H * 2);
    atlas_vectors = g.alloc(size_t(B) * H * 2 * (cfg.layers + 2));"""),
        ("if (cfg.glimmer) rmsnorm(e, x, ones,", """atlas_vector(e, x, 0, T);
    if (cfg.glimmer) rmsnorm(e, x, ones,"""),
        ("hyper_pre(e, ly.ahc, T, true, xn);", """hyper_pre(e, ly.ahc, T, true, xn);
      atlas_vector(e, xn, li + 1, T);"""),
        ("gemm(e, xn, lm_head, io.logits, io.n_out, 0);", """atlas_vector(e, xn, cfg.layers + 1, io.n_out);
    gemm(e, xn, lm_head, io.logits, io.n_out, 0);"""),
        ("BufRef rlog, ridx,", "BufRef atlas_ids, atlas_weights, atlas_shared;\n  BufRef rlog, ridx,"),
        ("ridx = g.alloc(R * 4);", "ridx = atlas_ids = g.alloc(R * 4 * cfg.layers);"),
        ("rw = g.alloc(R * 4);", "rw = atlas_weights = g.alloc(R * 4 * cfg.layers);"),
        ("rsg = g.alloc((size_t)B * 4);", "rsg = atlas_shared = g.alloc((size_t)B * 4 * cfg.layers);"),
        ("encode_moe(e, ly, T);", """const size_t offset = size_t(li) * max_tokens * 4;
      ridx = atlas_ids.at(offset * cfg.topk);
      rw = atlas_weights.at(offset * cfg.topk);
      rsg = atlas_shared.at(offset);
      encode_moe(e, ly, T);"""),
    ]:
        if header.count(key) != 1:
            raise SystemExit(f"Unsupported inferd version, expected one {key}")
        header = header.replace(key, value)
    (CACHE / "atlas.h").write_text(header)
    subprocess.run(["clang++", "-std=c++20", "-O2", "-fobjc-arc", "-I", CACHE, "-I", src,
                    "-framework", "Metal", "-framework", "Foundation", "-framework", "IOKit",
                    "-framework", "IOSurface", ROOT / "showcase/runner.mm", "-o", RUNNER], check=True)


if __name__ == "__main__":
    build()
