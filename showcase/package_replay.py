"""Package the captured session for static hosting, without any server credentials."""
from pathlib import Path
import base64
import gzip
import json

source = Path(".cache/europa")
site = Path("replay")
site.mkdir(exist_ok=True)
manifest = json.loads((source / "settings.json").read_text())
events = []
rows = 0
chunk = bytearray()
size = 16
def write_vectors():
    # Group low and high bytes separately for better lossless compression.
    packed = gzip.compress(chunk[::2] + chunk[1::2], compresslevel=4, mtime=0)
    (site / f"vectors-{(rows - 1) // size}.bin").write_bytes(packed)
    chunk.clear()

with (source / "run.ndjson").open() as stream:
    for line in stream:
        event = json.loads(line)
        if "vectors" in event:
            data = base64.b64decode(event.pop("vectors"), validate=True)
            assert len(data) == 42 * 2048 * 2
            chunk.extend(data)
            rows += 1
            if rows % size == 0:
                write_vectors()
        events.append(event)
if chunk:
    write_vectors()
assert events[-1].get("complete") and sum(bool(e.get("done")) for e in events) == 5
manifest.update(rows=rows, chunkSize=size)
(site / "trace.bin").write_bytes(gzip.compress(json.dumps(events, separators=(",", ":")).encode(), mtime=0))
manifest["bytes"] = sum(p.stat().st_size for p in site.glob("*.bin"))
(site / "manifest.json").write_text(json.dumps(manifest, indent=2)+"\n")
print(manifest)
