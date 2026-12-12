# How the measurements are made

## Checkpoint and scope

The bundled recordings use the [4-bit MLX Community conversion](https://huggingface.co/mlx-community/Qwen4-35B-A3B-4bit) of [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B). The exact revision is `8f55c0174eea7d6ee46ccaefdc1b59b219800209`. [The digest file](../data/checkpoint.sha256) contains the published SHA-256 digests of the seven model shards and tokenizer. These matched the inputs used for the bundled examples. The weight files total 32,154,957,785 bytes and are separate from the viewer.

The Qwen [model configuration](https://huggingface.co/Qwen/Qwen4-35B-A3B/blob/main/config.json) defines the widths, layer sequence, attention types and n-gram settings. [Qwen’s architecture overview](https://huggingface.co/blog/qwen4#what-is-new-with-qwen4), the [Transformers reference](https://github.com/huggingface/transformers/blob/main/src/transformers/models/qwen4_moe/modeling_qwen4_moe.py) and [MLX-LM implementation discussion](https://github.com/ml-explore/mlx-lm/pull/2141) describe the operations and checkpoint layout.

The [recorder](../scripts/record.py) implements short, single-sequence text inference on the CPU. NumPy handles float32 arithmetic, with a small [C kernel](../scripts/q4.c) for affine group-64 4-bit matrix-vector products. Files are memory-mapped read-only. Only the chosen rows of the n-gram tables and eight selected experts per layer are needed. The vision tower and long-context pruning are idle in these examples. The conversion omits the original multi-token prediction module.

## Reproduction

The [README](../README.md#record-your-own-prompt) covers the Python environment. Use the local model directory containing `tokenizer.json`, `model.safetensors.index.json` and the seven `model-*.safetensors` shards. Run from the repository root. The compiler defaults to `cc` and can be selected with `CC`.

```sh
MODEL="$HOME/Models/Qwen4-35B-A3B-4bit"
MANIFEST="$PWD/data/checkpoint.sha256"
(cd "$MODEL" && shasum -a 256 -c "$MANIFEST")
.venv/bin/python scripts/record.py "$MODEL" --inventory --all
npm run build
npm test
```

`--inventory` rewrites the logical shape inventory and tensor samples. `--all` replaces the bundled traces from [the four prompts and generation limits](../scripts/examples.json). The recorder compiles its kernel into `.cache/q4.so` and compares representative products with explicitly dequantized rows. It checks the winning vocabulary score against an independent full-row product on every pass. Exact floating-point results can vary with the compiler, processor, library versions or checkpoint revision.

A single portable recording can also be made without launching the server.

```sh
.venv/bin/python scripts/record.py "$MODEL" \
  --prompt "A rainbow appears when" --tokens 6 \
  --portable rainbow.qwen.json
```

Use a plain text prefix. Tokenization runs with `add_special_tokens=False`. The optional browser recorder accepts up to 320 characters and 32 prompt tokens. A trace records at most 16 additional tokens, stopping early if a text end marker wins. Individual tokens are decoded separately, so byte fragments of some Unicode characters can display as replacement characters. The numerical token IDs remain available.

Prompt tokens take precedence over model predictions during the initial pass. Generation selects the highest logit without penalties or random sampling. Each saved final position also has a prediction for a possible continuation. The page displays it as a preview.

## One pass through the text model

The UI labels layers 1 through 40. A tensor path such as `layers.3.self_attn.q_proj.weight` uses the checkpoint’s zero-based layer index, so that matrix belongs to layer 4. Token IDs, expert IDs, row IDs and feature indices are zero-based.

1. **Embedding.** The input ID chooses one row from a 248,320 × 2,048 embedding. Four identical copies initialize the residual streams.
2. **N-gram lookup in layer 2.** Hashes of the two and three most recent IDs each index eight learned tables. Missing earlier IDs use the end-of-text ID. Sixteen 128-value rows concatenate into a 2,048-value vector. Learned projections produce four keys and a shared value. A gated read and a four-tap convolution at dilation 3 augment the streams before the attention mixer.
3. **Gated mixing.** Normalize the streams independently and concatenate 8,192 coordinates. One projection produces 256 mix features and four injection factors. After division by four, SiLU acts on the mix features and twice the sigmoid produces the injection factors. Expanding the mix features gives 8,192 gates. The mean of the four gated, normalized streams is the current 2,048-value input.
4. **Attention.** Thirty Gated DeltaNet layers update a recurrent state. Every fourth layer uses Qwen Sparse Attention. Add the 2,048-value result to each stream, scaled by its individual injection factor.
5. **Experts.** A fresh mixer reads the updated streams. A 256 × 2,048 router projects the result to 256 logits. Softmax over the top eight gives their weights. Each selected expert evaluates `Wdown · (SiLU(Wgate · x) ⊙ (Wup · x))` at width 512. One shared expert runs alongside them with its own sigmoid gate. Add their weighted sum to each residual stream using the second mixer’s factors.
6. **Readout.** After layer 40 the final mixer omits the four injection factors. The separate output head multiplies its 2,048-value result by 248,320 rows. Softmax turns the scores into a distribution.

### Why the two attention views differ

In Gated DeltaNet, 16 pairs of query and key heads serve 32 value heads. Each head has width 128. A four-position convolution and SiLU precede query and key normalization. Each value head keeps a 128 × 128 state. Writing `k` and `v` as column vectors, the update is

```text
S′    = α S
error = v − S′ᵀ k
S     = S′ + β k errorᵀ
read  = Sᵀ q / √128
```

The recorded α and β values separately control memory retention and correction. After normalization and a sigmoid output gate, 32 readouts of width 128 concatenate to 4,096 and project back to 2,048.

In Qwen Sparse Attention, 16 query heads share two key/value heads, each of width 256. Rotary encoding affects 64 coordinates per head. For a short sequence the weights are `softmax(QKᵀ / 16)` over the current and previous positions. A sigmoid gate controls the weighted values before the 4,096 → 2,048 projection. The architecture also has a 4-query, 1-key indexer of width 128. On long inputs it selects up to 512 groups of four keys plus a partial tail. The recorded sequences fit inside that budget. The recorder skips this unnecessary selection. Attention weights describe information mixing and cannot establish why a prediction was made on their own.

## Counting weights

[The shape inventory](../data/shapes.json) comes from the checkpoint headers. A packed 32-bit word contains eight 4-bit coefficients. The inventory multiplies the final packed dimension by eight and excludes storage scales and biases. It counts the original logical weights, including learned normalization and gating vectors. A repeated layer shape is stored once per type. The totals use the actual layer multiplicities.

| Group | Logical values |
| --- | ---: |
| 40 × 256 routed experts | 32,212,254,720 |
| 40 shared experts and their gates | 125,911,040 |
| 40 routers | 20,971,520 |
| 30 Gated DeltaNet blocks | 1,011,553,920 |
| 10 sparse attention blocks including indexers | 285,744,640 |
| Residual mixers and final mixer | 343,023,616 |
| Embedding and vocabulary head | 1,017,118,720 |
| **Text core** | **35,016,578,176** |
| Layer-2 n-gram tables, projections, normalization and convolution | 20,501,423,872 |
| Vision encoder | 446,571,248 |
| **Full MLX conversion** | **55,964,573,296** |

One routed expert has `3 × 2,048 × 512 = 3,145,728` weights. Each pass uses `40 × 8 = 320` of 10,240 routed experts, equivalent to 1,006,632,960 routed weights. It also uses the shared experts and the rest of the text computation. Counting the other core tensors in full gives 3,810,956,416 values. Replacing the full input table by the single row read gives 3,302,399,104 before the extra n-gram module. These are counting conventions for understanding the advertised roughly 3B active size. The app’s storage calculator uses decimal GB and excludes metadata, caches and workspaces.

## What the HTML stores

The 51 recorded token positions each have 82 selectable vectors, making **4,182 full 2,048-coordinate vectors** across the four examples. These positions are the embedding, the two inputs per decoder layer and the final readout. A separate n-gram vector and winning output row are also retained for each token.

Each trace pairs a small JSON file with a little-endian binary16 array. JSON offsets count 16-bit elements. An index `i` is zero-based and `t = i + 1` includes the current position. [The decoder](../src/model.js) reads each token in the following order.

| Segment | Value count |
| --- | ---: |
| Input embedding | 2,048 |
| **Repeat the next seven rows once per layer** | **40 layers** |
| Attention input, expert input | 2 × 2,048 |
| Attention and expert injection factors, shared gate | 4 + 4 + 1 |
| Top expert IDs and their mixture weights | 8 + 8 |
| Router logits | 256 |
| Memory keep/write gates or attention head weights | 64 or 16 × t |
| First eight gate, up and down values for the shared and eight routed experts | 9 × 3 × 8 |
| Four starting stream values and both unscaled updates at coordinate 0 | 4 + 2 |
| **After the layer loop** | |
| Final readout, n-gram vector, winning vocabulary row | 3 × 2,048 |

The JSON also records each token ID and piece, 16 selected lookup rows, the top ten candidate IDs, strings, probabilities and logits, and softmax denominators computed over the full vocabulary at temperatures 0.5, 1, 1.5 and 2. The page can rescale these ten probabilities and account for all remaining probability mass.

The weight sample files hold a small patch per text tensor. Typical matrices retain their upper-left 16 × 16 corner. Expert banks use expert 0 as a fixed reference. One-dimensional arrays retain up to 256 consecutive values. In addition, each layer retains row 0 of its query or QKV projection, router and shared-expert gate. These 120 complete rows support the running-sum tool. Products use the replayed values, so they can differ slightly from live float32 results.

The builder separates the low and high bytes before DEFLATE and Base64 encoding. The page decodes each example on demand. An imported `qwen-atlas-v1` file uses the same JSON and an uncompressed Base64 `values` field. It stays in memory for that session. It includes text and model outputs, so consider the prompt before sharing it.
