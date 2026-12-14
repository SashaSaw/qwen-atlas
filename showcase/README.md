# Multi-agent showcase

[Open the Europa recording in Token Flight](https://sashasaw.github.io/qwen-atlas/replay/#flight) or [replay the team run](https://sashasaw.github.io/qwen-atlas/replay/). No local engine or model is needed. The recorded run contains four agents and a Lead, 486 output tokens and 1,040 input rows. Speeds are the original measurements. Vectors load on demand, about 131 MB for the complete run.

In Token Flight the colour-coded cards show the exact input and predicted output for each active agent. Prompt processing has no output until the final prompt token. During decode the preceding prediction becomes the next input. Hover over a token to see its full text and ID.

## Run locally

For a new installation, follow the [hardware and setup guide](../QUICKSTART.md#set-up-live-inference). It covers the Metal build, checkpoint download, n-gram multipliers and a short test run.

From the Atlas root, run `npm run showcase`. Open [the dashboard](http://127.0.0.1:4174) when the terminal says Atlas is ready. Stop with Ctrl+C to free GPU memory.

## Requirements

- Node.js 20.19 or later and the Atlas dependencies installed with `npm ci`. The server uses esbuild to bundle the original Three.js scene, shaders and fonts on startup.
- A compatible Apple Silicon Mac, Xcode with the Metal toolchain for a source build and a built [inferd](https://github.com/Incept5-AI/inferd) Metal tree at `../inferd/backends/metal` with `build/core.metallib`. Tested against commit `a3c1913` on an M4 Pro with 48 GiB of unified memory. Set `INFERD_METAL` to override the directory. The adapter depends on this version's internal model API.
- The MLX Qwen4-35B-A3B-4bit checkpoint at `~/models/Qwen4-35B-A3B-4bit` prepared for inferd, including its PLE multipliers. Set `ATLAS_MODEL` to override the path. Leave space for the model in memory. The runner maps the n-gram table from disk.
- The Python environment from the [Atlas recorder instructions](../README.md), including tokenizers. Set `ATLAS_PORT` to change the port.

## Show the team

1. Keep the four agents and press **Run team**. Engineer, Scientist, Designer and Strategist take independent roles on the same brief. The four sequences share one Metal model and advance together. The optional Lead then reads a budget of 320–1,024 tokens of notes divided equally among the agents. **Max tokens** accepts any whole number from 1 through 2,048 per agent, including the Lead. The default is 128. Above 128 the prompts drop their 60-word constraint. Generation can still stop early.
2. Click a card to follow its inputs. Each card shows the average output tokens per second since its first generated token. The rate appears after the second output token. Prompt and stop tokens are excluded. The strip shows the eight experts at the selected layer. Scroll inside a card to read earlier output.
3. Drag to orbit, Shift-drag to pan and zoom in on a sheet to open it. Click **Layer view** to expand the selected layer, then hover over an expert for its rank and weight. Press Esc to fold the layer back into the model. **Expert grid** shows a row per layer with experts 0–255 left to right. The shared gate is an independent sigmoid.
4. **Pause** freezes the inspector and agent cards while inference continues. **Replay** advances all team cards together by inference step, then plays the Lead. Each card highlights the newest text and shows the recorded speed and routes at that step. Drag the timeline, step, replay, or select **Latest**. Input IDs appear before the arrow. A prediction appears after the arrow when sampling begins. The last prediction has no new routes until fed back into the model.
5. **Save trace** downloads the session as NDJSON including prompts and model text. Save before starting another team or refreshing. The dashboard replays in memory only. The manifest is available under the parameter count.

## Watch a live flight

Open [Token Flight](http://127.0.0.1:4174/#flight) on the Mac and press **Run team**, or switch to Token Flight while the team is running. **Live** holds the selected layer and operation while the tokens, vectors and expert paths update together. Select another layer or scrub to any operation. Click **Live** to freeze a step, or **Play** to follow that token from the input. **Go live** returns to the newest complete step.

Check **Play from first output** before starting a run to animate the first prediction and each subsequent step in order. The default speed switches to one step per second. The animation can fall behind inference and keeps playing after the run finishes. The live view may skip intermediate steps between display frames. Every step remains in the local timeline. inferd reports all layers together per input, so animation timing illustrates the sequence of operations.

## Follow simultaneous tokens in slow motion

Open [Token flight](http://127.0.0.1:4174/#flight) and press **Play** to try the warm-up token. For a team run, choose an agent, use the bottom timeline to select an input, then choose **Token flight**. Press **Play** to fly through successive inputs from that position. Manually choosing an input pauses and rewinds its flight. Return to Model view and press **Latest** to follow live generation.

- **All paths** shows one colour per active specialist at the same inference step. A path ends when that agent stops. The Lead runs separately. Opening Token flight from live Lead synthesis defaults to the last shared team step. Select the Lead card to inspect its own flight.
- Each colour follows its own embedding row and eight routed experts per layer. The selected card controls the underlying sheets, vector plot and inspector. Each travelling sheet shows the magnitude of that agent’s 2,048 measured values. Click **All paths** to switch to **Solo** for a larger view with signed values.
- **Follow token** tracks the current token through each layer. **Free pan** starts with the entire model in view and remembers your framing. Dragging switches to Free pan in place. Switch back to Follow token to rejoin playback at your previous tracking zoom. Use the upper slider to scrub. Scroll or use the camera buttons to zoom. **Fit all** frames the complete input-to-output path with all 40 layers expanded. Zoom preserves the viewing angle and proportions. Labels thin out at a distance and reappear as you zoom in.
- Choose a speed from 0.1× through **1 token/s**. At maximum speed the agents advance one recorded step together each second. Solo stops after the selected agent. All paths continues with remaining specialists and then the Lead. At 1× the display budgets 2.5 seconds per block and 105 seconds per input. Pause and use the step buttons to inspect individual operations. Select a layer number to jump directly to its experts.
- In Solo, one path goes to the input token's embedding row. The travelling grid shows all 2,048 measured values at the embedding and layer boundaries. Cyan and violet distinguish positive and negative values. The label above the plot identifies the captured vector. Intermediate motion illustrates the data flow between snapshots.
- The router shows the actual eight selected expert cells, their IDs and a separate shared branch. The percentages below the model use the selected input. Agent cards show the token text and expert routes from the selected step. The final outgoing pulse identifies the greedy prediction, available from the last prompt input onward.
- Expand **Inspect tensors** and choose an expert and zero-based input, hidden and output indices. The resulting gate, up and down indices identify one path in the unpacked checkpoint. Each hidden unit combines all inputs and each output combines all hidden units. The wires in the scene group these connections. They do not measure individual weight influence.

Use `node tests/flight.mjs` with the server running to check playback, operation stepping, expert labels and tensor selection.

## Reading the 3D scene

Before the first team run the viewer shows the final input of a local warm-up on “The quick brown fox”. It is excluded from team statistics. The live scene uses the offline viewer’s renderer, shaders, camera and sheet expansion. The embedding, each decoder sheet and the output head show 2,048 measured BF16 values each. The forty decoder textures are the attention inputs. The output texture is the input to the language model head. The pulse is an animation, independent of kernel timings.

The expanded view illustrates the architecture. Projection and memory sheets reuse their parent layer’s attention input as a texture. The router highlights selected IDs and each expert group fills proportionally to its routing weight or shared gate. Individual operation outputs and attention maps are not captured.

## Scope and validation

This local server runs one team at a time. Closing the tab drains the current batch. It uses inferd directly through a dedicated Objective-C++ executable, separate from the OpenAI-compatible server. It cannot tap other applications. Each role is a prompted generation without tools. Greedy generation, one input per active slot per step, 4,096 tokens per slot including the prompt. No speculative or cached prompt rows. The header counts all generated output tokens across both phases, excluding prompt and stop tokens. Output tok/s counts the last second of generation in the current phase. On completion, Peak output tok/s shows the busiest one-second window from either phase. Max output tokens shows the actual longest answer by any one agent.

The unified memory gauge updates every second, including during replay. It estimates Mac usage from wired, anonymous and compressed pages less purgeable pages, so it can differ from Activity Monitor. The separate inferd figure is the runner process’s physical footprint. Hover for Metal allocations. These overlap and should not be added together. Browser replay history is separate from the runner. Long generations can retain over 1 GiB in the browser.

Header assets come from [Qwen](https://qwen.ai/) and [inferd](https://inferd.incept5.ai/) and are served locally.

The build generates a private header in `.cache/showcase` that redirects the three routing scratch buffers to separate per-layer offsets. It uses inferd’s existing GPU copy kernel for 42 vector snapshots and reads the results after the normal step wait. The HTTP stream includes `vectors` as base64 little-endian BF16 in stage order. Each input adds 172,032 raw bytes in memory for replay. Save trace omits these display vectors to keep routing exports small. No changes to inferd's checkout or kernels. The Python bridge checks the routes and streams NDJSON over a loopback POST. For each input, base64-decode `routes` into 40 contiguous little-endian records of 68 bytes each. Each is eight int32 expert IDs, eight float32 weights in corresponding order and one float32 shared gate. Layers and n-gram heads in the data are zero-based. Display layer numbers start at 1. Agent IDs are relative to the phase.

Counts use the checkpoint's unpacked tensor shapes. Each forward row includes all fixed text weights, 320 expert slices, one input embedding row and 16 n-gram rows. The team counter deduplicates these by layer/expert, token ID and head/row across both phases. Counts exclude vision, quantization metadata and caches. They describe logical parameter selection. No memory bus or causal contribution measurements are made.

With the server idle on port 4174, run `node tests/showcase-scene.mjs` for WebGL, layer expansion and mobile layout, then `node tests/showcase.mjs` after installing Playwright Chromium. This performs real generation, checks the exported routes for every row, exercises navigation and saves a preview in `artifacts/showcase.png`.


## Rebuild the hosted recording

Run `node showcase/pages.mjs` to rebuild the static UI from the local showcase. The recording is already in `replay/`. Serve it with `python3 -m http.server 4186 --bind 127.0.0.1 --directory replay` and run `node tests/pages.mjs` against it.

To capture a fresh Europa session while the local server is ready, run `python3 showcase/capture.py` from the project root. The raw response stays in `.cache/europa/`. The capture script refuses to overwrite a previous recording. Run `python3 showcase/package_replay.py` to encode the public trace and lossless BF16 vector chunks. Rebuild the UI, check the test expectations against the new recording and review generated content before publishing. GitHub Pages serves `replay/` from the root of `main`.
