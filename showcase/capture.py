"""Save one local run, including the BF16 vectors omitted by Save trace."""
import json
from pathlib import Path
import re
from urllib.request import Request, urlopen

base = "http://127.0.0.1:4174"
folder = Path(".cache/europa")
folder.mkdir(parents=True, exist_ok=True)
settings = dict(brief="How would you build a research station beneath the ice on Europa?",
                agents=4, limit=128, synthesize=True)
with urlopen(base) as page:
    key = re.search(r'name="atlas" content="([^"]+)"', page.read().decode())[1]
with urlopen(base + "/manifest.json") as response:
    counts = json.load(response)["counts"]
request = Request(base + "/run", json.dumps(settings).encode(),
                  {"X-Atlas-Session": key, "Content-Type": "application/json"})
target = folder / "run.ndjson"
if target.exists() and target.stat().st_size:
    raise FileExistsError(target)
with urlopen(request, timeout=180) as response, target.open("wb") as out:
    for line in response:
        event = json.loads(line)
        if "error" in event:
            raise RuntimeError(event["error"])
        if event.get("phase") or event.get("done"):
            print(event.get("phase",event.get("agent")), event.get("output",""),flush=True)
        out.write(line)
    assert event.get("complete")
(folder / "settings.json").write_text(json.dumps(dict(settings=settings,counts=counts)))
