# Run Neural Atlas on your hardware

Choose the experience you want before downloading any weights.

| Goal | Hardware and software | Where to start |
| --- | --- | --- |
| Watch the four agents and the Lead | Current browser on Windows, macOS or Linux | [Open Token Flight](https://sashasaw.github.io/qwen-atlas/replay/#flight) or [serve the recording locally](#run-the-recording-locally) |
| Explore the four built-in examples offline | Current browser | Download [index.html](https://raw.githubusercontent.com/SashaSaw/qwen-atlas/main/index.html) and open the saved file directly |
| Run your own team with live expert routing | Compatible Apple Silicon Mac, inferd Metal and the Qwen4 checkpoint | [Set up live inference](#set-up-live-inference) |
| Record a short custom prompt on a CPU | POSIX shell, C compiler, Python and the same checkpoint | [CPU recorder instructions](README.md#record-your-own-prompt) |

The live team adapter uses macOS frameworks and Metal. This repository has no live team backend for CUDA, Windows, Linux or Intel Macs. The browser replay includes the measured routes and vectors from a real run. You can inspect them without installing inferd.

## Run the recording locally

With Git and Python 3 installed, run these commands in a terminal. Skip the clone if you already have the repository.

```sh
git clone https://github.com/SashaSaw/qwen-atlas.git
cd qwen-atlas
python3 -m http.server 4186 --bind 127.0.0.1 --directory replay
```

On Windows, use `py -3` in place of `python3`. You can also download and extract the [repository ZIP](https://github.com/SashaSaw/qwen-atlas/archive/refs/heads/main.zip) and run the server command from the extracted folder.

Open [Token Flight](http://127.0.0.1:4186/#flight) and press **Play**, or open [Model view](http://127.0.0.1:4186/) and press **Replay run**. The replay fetches data files over HTTP, so keep the server running. The entire recording is about 131 MB. Press **Ctrl+C** to stop the server.

## Set up live inference

### 1. Check your Mac

The live showcase ran on an **M4 Pro with 48 GiB of unified memory and macOS 27.0.1**. This is a tested configuration. We have not established a minimum memory size. The [pinned inferd hardware notes](https://github.com/Incept5-AI/inferd/blob/a3c1913beedf91defe0d501929b9ca0b3d1d7e97/backends/metal/README.md#requirements) recommend M5 or newer, describe limited M4 testing and treat macOS 26 as experimental.

- Reserve at least 35 GB of disk space for the checkpoint and additional room for Xcode, its Metal toolchain, the repositories and dependencies. The seven weight files total 32.15 GB. Disk size and active memory use differ.
- Install Git, [Node.js](https://nodejs.org/) 20.19 or newer with npm, and [Python 3.13](https://www.python.org/downloads/). The commands use Terminal and the default macOS shell.
- For a fresh build, install full Xcode with Metal 4 support, open it once and finish its setup. The standalone Command Line Tools do not include the Metal compiler.

```sh
uname -m
sw_vers -productVersion
git --version
node --version
npm --version
python3.13 --version
```

Expect `arm64` on Apple Silicon. Check unified memory under **Apple menu → About This Mac**. If you manage Python with uv, use the alternative in step 3.

### 2. Get the repositories and build inferd

Use sibling folders for the default paths. These commands assume a new checkout. If you already have Atlas, use your existing folder instead of cloning it again.

```sh
mkdir -p "$HOME/dev"
cd "$HOME/dev"
git clone https://github.com/SashaSaw/qwen-atlas.git
git clone https://github.com/Incept5-AI/inferd.git
cd inferd
git checkout --detach a3c1913beedf91defe0d501929b9ca0b3d1d7e97
cd backends/metal
```

Atlas uses inferd's internal C++ API, so the exact revision matters. If you already have matching sources and a working `build/core.metallib` built for your macOS version, continue to step 3. Otherwise check the compiler. Adjust the path if you installed Xcode elsewhere.

```sh
export DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer
xcodebuild -version
xcrun metal --version
```

If the last command reports a missing Metal toolchain, run `xcodebuild -downloadComponent MetalToolchain` in this terminal and repeat the check. Then build on the Mac that will run Atlas.

```sh
cd "$HOME/dev/inferd/backends/metal"
./build.sh
ls -lh build/core.metallib
```

Atlas starts its own local runner. You can skip inferd's separate HTTP server and default model installer.

### 3. Install Atlas dependencies

```sh
cd "$HOME/dev/qwen-atlas"
npm ci
python3.13 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt huggingface_hub
```

If you use uv, replace the last two commands with `uv venv --python 3.13 .venv` and `uv pip install --python .venv/bin/python -r scripts/requirements.txt huggingface_hub`.

### 4. Download and verify the checkpoint

Use the [MLX Community 4-bit Qwen4-35B-A3B checkpoint](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit). If you already have this revision, set `ATLAS_MODEL` to its directory and skip the download. Keep the same terminal open for the remaining steps.

```sh
cd "$HOME/dev/qwen-atlas"
export ATLAS_MODEL="$HOME/models/Qwen4-35B-A3B-4bit"
.venv/bin/hf download mlx-community/Qwen4-35B-A3B-4bit \
  --revision 8f55c0174eea7d6ee46ccaefdc1b59b219800209 \
  --local-dir "$ATLAS_MODEL"
```

Verify the files. Expect eight `OK` lines for the seven shards and tokenizer.

```sh
MANIFEST="$PWD/data/checkpoint.sha256"
(cd "$ATLAS_MODEL" && shasum -a 256 -c "$MANIFEST")
```

The conversion omits three n-gram multipliers used by layer 2. Run inferd's helper once per checkpoint directory. It writes a 144-byte file alongside the original weights.

```sh
.venv/bin/python "$HOME/dev/inferd/backends/metal/tools/qwen4_ple_multipliers.py" "$ATLAS_MODEL"
ls -l "$ATLAS_MODEL/inferd-ple-multipliers.safetensors"
```

### 5. Start the dashboard

```sh
cd "$HOME/dev/qwen-atlas"
npm run showcase
```

Atlas compiles the local adapter, loads Qwen4 and runs a warm-up. Wait for `Atlas ready at http://127.0.0.1:4174`. Open [local Token Flight](http://127.0.0.1:4174/#flight) on the same Mac. Keep the terminal running. The dashboard binds to loopback.

### 6. Verify a live run

1. For a short check, set **Agents** to 1 and **Max tokens** to 16. Press **Run team**. Confirm **Processed rows** and **Total output tokens** increase and the agent card fills in. Check the unified memory gauge.
2. For the full demo, select **4** agents, **128** max tokens and **Lead synthesis**. Enter a brief and press **Run team**. Engineer, Scientist, Designer and Strategist run together. The Lead then combines their notes.
3. In **Token Flight**, **Live** shows the latest complete step at your chosen layer. Each agent's colour follows its input and predicted output. Prompt rows show **No output** until the first prediction. Click **Live** to freeze a step and **Go live** to catch up.
4. To watch every step in order, check **Play from first output** before starting a run. The animation can fall behind inference. **Follow token** tracks the current token. **Free pan** and **Fit all** let you inspect the whole model.
5. Use **Save trace** before refreshing or starting another run. The NDJSON includes the prompt, outputs and expert routes. For a complete recording with vectors, follow [the capture instructions](showcase/README.md#rebuild-the-hosted-recording).

Press **Ctrl+C** in the server terminal to stop inferd and release its memory. To run again, repeat step 5 with the same environment variables.

## Custom paths and ports

| Variable | Default | Point it at |
| --- | --- | --- |
| `INFERD_METAL` | `../inferd/backends/metal` relative to Atlas | Metal source folder containing `src/` and `build/core.metallib` |
| `ATLAS_MODEL` | `~/models/Qwen4-35B-A3B-4bit` | Directory containing `config.json`, tokenizer, shards and multipliers |
| `ATLAS_PORT` | `4174` | Available local port |

For a custom installation, run the multiplier helper from your own Metal checkout in step 4. Then launch from the Atlas root with your paths.

```sh
INFERD_METAL="$HOME/src/inferd/backends/metal" \
ATLAS_MODEL="/Volumes/Models/Qwen4-35B-A3B-4bit" \
ATLAS_PORT=4180 npm run showcase
```

Open the address printed by the server with `/#flight` appended.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `Build inferd first` | Check `INFERD_METAL` and confirm `build/core.metallib` exists under it. |
| `xcodebuild` reports Command Line Tools or `missing Metal Toolchain` | Set `DEVELOPER_DIR` to the full Xcode installation and follow step 2. |
| `Unsupported inferd version` or a C++ compile error | Compare `git -C ../inferd rev-parse HEAD` with step 2. Check the active Xcode installation and rebuild the kernels for your macOS version. |
| Missing `config.json`, unexpected layout or `Expected MLX Qwen4-35B-A3B-4bit` | Check the case and location of `ATLAS_MODEL`. Verify the revision and checksums in step 4. |
| `Could not initialise inferd` or `Metal runner stopped` | Read the preceding terminal error. Confirm the multiplier file, kernel build and available memory. |
| Port already in use | Stop the other server or set `ATLAS_PORT`. The CPU recorder also defaults to 4174. |
| The Mac becomes slow | Close other large applications and try a shorter run with one agent. Replay remains available without loading the checkpoint. |
| Blank replay or missing vectors | Serve the whole `replay/` directory over HTTP and use a current browser. Opening `replay/index.html` directly from disk cannot load the data files. |
