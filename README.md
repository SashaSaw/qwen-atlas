# Neural Atlas

Explore [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B) one token at a time. Rotate a Three.js model of all 40 decoder layers, open a layer and trace its matrix operations, then watch a selected word become the next input.

**Open [index.html](index.html) in a current browser.** This single file includes the visualizer, fonts, shaders, four recordings, weight samples and licenses. It runs offline from disk. You can share just that file. The optional Python recorder needs a separate local checkpoint.

![The token fox passes through a turquoise input, forty blue and violet decoder sheets and a gold output head. The leading prediction is jumps.](docs/preview.png)

## A five-minute tour

1. Press **Play**. The first recording starts on the last token of “The quick brown fox”. The score for “ jumps” rounds to **51.3%**. Greedy decoding appends the top choice. The next pass starts with that token.
2. Switch **Example** to the sky prompt. With **Step by → Token**, advance through “ Ray” and “leigh”. Go back, choose **Word**, then advance through “Rayleigh” in one step. **T** toggles between token chips and joined text. Word steps group pieces separated by whitespace and keep attached punctuation.
3. In **Token inspector**, choose **Grid**. Open the vector, select a coordinate and follow it through the layers. Compare attention inputs with expert inputs. Use **CSV** for all 2,048 values.
4. In **Layer view**, compare layers **2**, **3** and **4**. Layer 2 adds bigram and trigram lookups. Layers 2 and 3 keep a recurrent memory. Layer 4 reads cached keys and values. Choose **Matrix flow** for every learned tensor along that path.
5. Open **Expert routing**. Pick a highlighted expert, inspect its gates, then follow its contribution into four residual streams. In **Matrices**, select the expert router and choose **Multiply row 0**. **Run sum** adds the 2,048 products. The projection menu also offers the query, shared gate and winning vocabulary row.
6. In **Parameters**, change tokens to see which 320 of the 10,240 routed experts run. Switch between the core and full checkpoint. Select any weight group to see the exact count, formula and role.

The **Field guide** includes a walkthrough and glossary. The information button beside the model name explains the data and links to the sources.

## Controls

| Action | Mouse, touch or key |
| --- | --- |
| Orbit, pan, zoom | Drag, Shift-drag or right-drag, wheel or pinch |
| Reset camera | `R` |
| Play and pause | `Space` |
| Step backward or forward | `←` and `→` using the chosen word, token, layer or operation size |
| Jump a decoder layer | `Shift` + `←` or `→` |
| Move to a specific position | Drag the timeline, click a token or open the stage selector |
| First prompt token, last readout | `Home`, `End` |
| Toggle inspector, labels, full screen | `I`, `L`, `F` |
| Open guide, close dialog | `?`, `Esc` |

Playback ranges from 0.05× to 8×. At 1× a pass lasts about 4.6 seconds. Playback time is chosen for legibility. The arrow buttons use the selected step size. The player always animates the recorded sequence in order.

## How to read the picture

- **Model view** has one 32 × 64 grid per sheet. Brightness reflects the magnitude of 2,048 measured values relative to that sheet. Decoder sheets show attention inputs and switch to the corresponding expert input at that stage. Cyan and violet in the inspector distinguish positive and negative values.
- **Layer view** uses representative connections, weight samples and activations. Its eight routed groups and one shared group each show the gate, up and down projections. The moving pulse marks playback progress. Open **Matrix flow** for the exact shapes and order of operations.
- **Parameters** encodes the number of learned values by area. The 35,016,578,176-parameter core includes the input and output tables. The layer-2 n-gram module adds 20,501,423,872 and the vision encoder adds 446,571,248, bringing this conversion to 55,964,573,296 logical parameters. Vision is idle for text. The original release’s separate multi-token prediction module is absent from this conversion.

Each example is a **recorded forward pass** on the [MLX Community 4-bit checkpoint](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit). The HTML contains measurements and small samples of the weights. It runs the arithmetic demonstrations directly in the browser. Vector samples are rounded to 16-bit floats. Top-token scores come from the original calculation. Each prompt is plain text with no chat template. Temperature controls rescale the distribution while preserving the recorded greedy path.

## Work on the viewer

Use Node.js 20.19 or later and npm. The source lives under `src/`. The root `index.html` is generated.

```sh
npm ci
npm run build
npm test
npm run dev
```

Open [the local preview](http://127.0.0.1:4173) and reload after edits. The server rebuilds on changes under `src/` and `data/`. It only serves the page. Press `Ctrl+C` to stop it.

| Files | Purpose |
| --- | --- |
| `src/network.js`, `scene.js`, `gl.js`, `shaders.js`, `canvas.js` | 3D topology, camera, picking, GPU rendering and fallback |
| `src/model.js`, `main.js`, `menus.js` | Recording format, playback clock and navigation |
| `src/flow.js`, `matrices.js`, `layers.js`, `math.js`, `probes.js` | Tensor graph, operation details and numerical probes |
| `src/scale.js`, `guide.js` | Parameter map and field guide |
| `data/` | Model configuration, tensor shapes, weight samples and recorded examples |
| `scripts/` | Standalone builder, local preview and optional inference recorder |

## Record your own prompt

The optional recorder uses a local copy of **mlx-community/Qwen4-35B-A3B-4bit**. Its seven weight files take 32.15 GB. The CPU recorder memory-maps them read-only. It also needs a C compiler and a Python environment with NumPy and Hugging Face Tokenizers. The commands below use a POSIX shell and Python 3.13.

```sh
python3.13 -m venv .venv
.venv/bin/python -m pip install -r scripts/requirements.txt
npm run live -- --model "$HOME/Models/Qwen4-35B-A3B-4bit"
```

`npm run live` uses that location by default. Visit [the local recorder](http://127.0.0.1:4174), then choose **Example → Record a prompt**. Enter a short prefix of up to 32 input tokens and choose 1–16 new tokens. The server runs one recording at a time and binds to loopback. Save a custom recording before closing the page. The file includes the prompt and generated text.

Open the resulting `.qwen.json` from **Example → Local recordings** in any copy of the offline viewer. See [recording and architecture notes](docs/recording.md) for the exact checkpoint, command-line export, numerical conventions and binary layout.

## Verification

```sh
npm run format:check
npm run build
npm test
npm run test:dev
npx playwright install chromium webkit
npm run test:browser
npm run test:fallback
npm run test:webkit
```

The browser suite opens the finished file with networking disabled. It checks the camera, step controls, examples, CSV, numerical probes, expert routes, parameter counts and layouts from 320 to 1,920 pixels wide. **Settings → Reduce motion** freezes ambient movement. Browsers without WebGL2 use a canvas renderer with the same 3D camera and graph.

With the optional model environment installed, `npm run test:live` records a new prompt, exports it and imports the result into the standalone page. Set `QWEN_MODEL` to use another checkpoint directory.

## Credits

The architecture follows the [Qwen model card](https://huggingface.co/Qwen/Qwen4-35B-A3B), [configuration](https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/config.json) and [Qwen4 architecture notes](https://huggingface.co/blog/qwen4). The model’s Apache 2.0 license is included in [data/LICENSE-QWEN.txt](data/LICENSE-QWEN.txt). The offline page embeds notices for Three.js, fflate, Lucide, Inter, Space Grotesk and IBM Plex Mono under **About → Licenses and credits**.
