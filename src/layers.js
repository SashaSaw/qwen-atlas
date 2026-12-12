import { clamp, clean, esc, parts, pct, num, N, two, K, sparse, layerName, expertSamples } from './model.js'
import { go, signed, miniStat, readout } from './probes.js'

export const layerChooser = cursor =>
  `<label class="select-label">Layer<select data-select="layer">${Array.from({ length: N }, (_, i) => `<option value="${i + 1}" ${cursor === i + 1 ? 'selected' : ''}>${two(i + 1)} · ${layerName(i + 1)}</option>`).join('')}</select></label>`
const context = (pass, layer) => `Layer ${two(layer)}  /  ${esc(clean(pass.text))}  /  ID ${pass.id}`
const tabs = (layer, on) => `<div class="dialog-tools layer-tabs">${layerChooser(layer)}
  <div class="segmented">${[
    ['attention', 'Attention'],
    ['experts', 'Experts'],
    ['residual', 'Streams'],
  ]
    .map(([key, label]) => `<button data-replace="${key}" aria-pressed="${on === key}">${label}</button>`)
    .join('')}</div></div>`

export function attentionPanel({ pass, frame, ex, layer }, opt) {
  const info = pass.layers[layer - 1]
  const values = info.memory
  const qsa = sparse(layer)
  let chart = ''
  if (qsa) {
    const n = frame.index + 1
    const chosen = clamp(opt.head ?? 0, 0, 15)
    const head = values.subarray(chosen * n, (chosen + 1) * n)
    const focus = head.indexOf(Math.max(...head))
    const tokens = ex.steps.slice(0, n)
    chart = `<p>Each query asks which earlier tokens matter here. Head ${chosen + 1} puts its largest weight on <b>${esc(clean(tokens[focus].text))}</b> (${pct(head[focus])}). The current token can attend to itself.</p>
    <div class="heat-header"><span class="ins-title">16 query heads × ${n} position${n !== 1 ? 's' : ''}</span><span class="heat-tip">Choose a row</span></div>
    <div class="attention-map" style="--tokens:${n}">
    ${Array.from({ length: 16 }, (_, h) => `<button class="head-row" aria-pressed="${h === chosen}" data-head="${h}"><b>${two(h + 1)}</b>${tokens.map((s, j) => `<i style="--weight:${Math.sqrt(values[h * n + j])}" title="Head ${h + 1} · ${esc(parts(s.text))} · ${pct(values[h * n + j])}"></i>`).join('')}</button>`).join('')}</div>
    <div class="attn-tokens">${tokens.map((t, i) => `<span class="${i === focus ? 'top-pos' : ''}">${esc(clean(t.text))} <b>${pct(head[i])}</b></span>`).join('')}</div>
    <p>Each row sums to 100% before rounding. A weighted sum of the value vectors passes through an output gate and a 4,096 → 2,048 projection. These weights describe one step of computation. They cannot explain a whole prediction by themselves.</p>
    <details><summary>How does this scale to a million tokens?</summary><p>Sixteen 256-value query heads share two sets of keys and values. Rotary encoding adjusts 64 coordinates per head for position. An indexer with four query heads and one key head scores groups of four positions. It can select up to 512 complete groups, plus a trailing partial group. This short recording fits the budget, so all visible positions are used.</p></details>`
  } else {
    const h = clamp(opt.head ?? 0, 0, 31)
    chart = `<p>Each of 32 value heads keeps a 128 × 128 matrix of recent information. Every token updates that same matrix, keeping memory usage constant as the sequence grows.</p>
      <div class="heat-header"><span class="ins-title">Memory gates by value head</span><span class="heat-tip">Choose a column</span></div>
      <div class="gate-chart">${Array.from({ length: 32 }, (_, j) => `<button data-head="${j}" aria-label="Value head ${j + 1}" aria-pressed="${j === h}" title="Head ${j + 1} · keep ${pct(values[j])} · update ${pct(values[32 + j])}"><span><i style="height:${100 * values[j]}%"></i></span><span><i style="height:${100 * values[32 + j]}%"></i></span><b>${j + 1}</b></button>`).join('')}</div>
      <div class="stat-grid three">${miniStat('Value head', two(h + 1))}${miniStat('Keep old state α', pct(values[h]), 'var(--teal)')}${miniStat('Write strength β', pct(values[h + 32]), 'var(--violet)')}</div>
      <p>The first gate retains ${pct(values[h])} of the previous memory. The key reads a prediction from that decayed state. The second gate writes ${pct(values[32 + h])} of the error between the observed value and that prediction. These gates act independently.</p>
      <details><summary>Follow the recurrent update</summary>
      <p>A four-position depthwise convolution and SiLU transform the projected queries, keys and values. A pair of value heads shares each of the 16 query/key heads. With normalized key k and scaled query q, the update in one head is</p>
      <div class="formula">S′ = αS<br>Δ = β(v − kᵀS′)<br>S ← S′ + kΔᵀ<br>read = qᵀS</div>
      <p>The model normalizes the result, multiplies it by a sigmoid output gate and projects all 4,096 components back to 2,048.</p></details>`
  }
  return {
    title: qsa ? 'Qwen Sparse Attention' : 'Gated DeltaNet',
    kicker: context(pass, layer),
    body:
      tabs(layer, 'attention') +
      chart +
      `<div class="sub-actions">${layer === 2 ? go('ple', 'N-gram lookup') : ''}${go('matrices', 'Inspect weight matrices')}</div>`,
  }
}

export function expertPanel({ pass, layer }, opt) {
  const info = pass.layers[layer - 1]
  const rank = opt.rank ?? 0,
    shared = rank === K
  const id = info.ids[rank]
  const scale = shared ? info.shared : info.scores[rank]
  const samples = expertSamples(info, rank)
  const bin = opt.channel ?? 0
  const x = samples.gate[bin],
    y = samples.up[bin]
  const act = (x / (1 + Math.exp(-x))) * y
  const weights = Array.from(info.scores)
  const contribution = samples.down[0] * scale
  const selected = Array.from(info.ids)
  const lo = Math.min(...info.router),
    hi = Math.max(...info.router)
  const tile = (logit, i) => {
    const r = selected.indexOf(i)
    const intensity = (logit - lo) / Math.max(0.0001, hi - lo)
    const title = `Expert ${i} · ${signed(logit, 3)}${r < 0 ? ' · inactive' : ' · ' + pct(weights[r])}`
    const attrs = `style="--int:${intensity.toFixed(2)}" title="${title}" data-expert="${i}"`
    return r >= 0
      ? `<button ${attrs} data-rank="${r}" aria-label="${title}" aria-pressed="${r === rank}"></button>`
      : `<i ${attrs}></i>`
  }
  return {
    title: 'Mixture of experts',
    kicker: context(pass, layer),
    body:
      tabs(layer, 'experts') +
      `<p>A 256 × 2,048 router scores the token. The top eight experts share 100% of the routed weight. A separate sigmoid gate controls one shared expert.</p>
    <div class="expert-board">
      <div class="route-grid">${Array.from(info.router, tile).join('')}</div>
      <div class="ranks">
      ${selected.map((k, i) => `<button class="rank" data-rank="${i}" aria-pressed="${i === rank}"><span>#${k}</span><i><b style="width:${(100 * weights[i]) / weights[0]}%"></b></i><strong>${pct(weights[i])}</strong></button>`).join('')}
      <button class="rank" data-rank="8" aria-pressed="${shared}"><span>Shared</span><small>Gate</small><strong>${pct(info.shared)}</strong></button>
      </div>
    </div>
    <span class="fine" id="expert-readout">${shared ? 'The shared expert is always active.' : `Expert ${id} · router logit ${signed(info.router[id], 4)}`} · IDs start at zero</span>
    <section class="sub-section">
      <h3>${shared ? 'Shared expert' : 'Expert ' + id} <span class="muted">· 3,145,728 weights</span></h3>
      <p>Two 2,048 → 512 projections produce a gate and an “up” vector. The gate passes through SiLU and multiplies the up vector element by element. A third matrix maps those 512 products back to 2,048 values.</p>
      <div class="sample-tabs">
        <span>First eight hidden coordinates</span><div class="segmented">${Array.from({ length: 8 }, (_, i) => `<button data-coordinate="${i}" aria-pressed="${bin === i}">${i}</button>`).join('')}</div>
      </div>
      <div class="formula">SiLU(${signed(x, 4)}) × ${signed(y, 4)} ≈ ${signed(act, 5)}</div>
      <p>For output coordinate 0, this expert contributes ${signed(samples.down[0], 5)} × ${scale.toFixed(4)} ≈ <b>${signed(contribution, 5)}</b>. Adding all nine contributions gives <b>${signed(info.moeUpdate, 5)}</b> before the residual update.</p>
    </section>
    <div class="sub-actions">${go('residual', 'Where the sum goes')}${go('matrices', 'Explore matrices')}</div>`,
    mount(root) {
      function describe(target) {
        if (target.dataset.expert) root.querySelector('#expert-readout').textContent = target.title
      }
      root.querySelector('.route-grid').onpointerover = e => describe(e.target)
      root.querySelector('.route-grid').onpointerdown = e => describe(e.target)
    },
  }
}

export function residualPanel({ pass, layer }, opt) {
  const info = pass.layers[layer - 1]
  const r = opt.stream ?? 0
  const one = i => info.initial[i] + info.attnUpdate * info.injectA[i]
  const twoUpdates = i => one(i) + info.moeUpdate * info.injectM[i]
  return {
    title: 'Four residual streams',
    kicker: context(pass, layer),
    body:
      tabs(layer, 'residual') +
      `<p>The token starts with four copies of its embedding. Each block reads a gated mixture of the streams, then writes a different amount of its result back to each one.</p>
    <div class="stream-table">
      <div><span>Stream</span><span>Input</span><span>After attention</span><span>After experts</span></div>
      ${Array.from({ length: 4 }, (_, i) => `<button data-stream="${i}" aria-pressed="${r === i}"><strong>${two(i + 1)}</strong><span>${signed(info.initial[i], 4)}</span><span>${signed(one(i), 4)}</span><span>${signed(twoUpdates(i), 4)}</span></button>`).join('')}
    </div>
    <p class="fine">Coordinate 0 of each 2,048-value stream. Values after each update are reconstructed from rounded measurements.</p>
    <section class="sub-section"><h3>Stream ${r + 1}</h3>
      <p>The attention result adds one scaled update. The combined expert output adds another. Both injection factors range from 0 to 2.</p>
      <div class="formula">${signed(info.initial[r], 5)} + ${info.injectA[r].toFixed(4)} × (${signed(info.attnUpdate, 5)}) ≈ ${signed(one(r), 5)}<br>${signed(one(r), 5)} + ${info.injectM[r].toFixed(4)} × (${signed(info.moeUpdate, 5)}) ≈ ${signed(twoUpdates(r), 5)}</div>
    </section>
    <details><summary>How is a mixed input formed?</summary><p>Normalize each stream by its root mean square, then apply learned scales. Concatenate 4 × 2,048 values. One projection compresses these to 256, and another expands them into 8,192 sigmoid gates. Gate each coordinate, then average across four streams. The result is the input vector shown by the inspector.</p><p>In the MLX checkpoint the first projection also produces four injection coefficients, giving it 260 rows. The final mixer has no injection and uses just 256 rows.</p></details>
    <div class="sub-actions">${go('vector', 'Explore the vector')}${go('matrices', 'Inspect mixer weights')}</div>`,
  }
}

export function plePanel({ pass, ex, frame }) {
  const prefixes = ['⟨start⟩', '⟨start⟩', ...ex.steps.slice(0, frame.index + 1).map(s => esc(parts(s.text)))]
  return {
    title: 'An extra lookup at layer 2',
    kicker: 'N-gram embeddings',
    body: `<p>Short token patterns have their own learned table. Just before layer 2’s attention mixer, the current token and its two neighbors select 16 rows from more than 20 billion weights.</p>
    <div class="gram-tables">
      ${[2, 3]
        .map(
          (n, k) => `<div><h3>${k === 0 ? 'Bigram' : 'Trigram'}</h3>
        <div class="gram-tokens">${prefixes
          .slice(-n)
          .map(t => `<b>${t}</b>`)
          .join('')}</div>
        <div class="axis"><span>Table</span><span>Selected row</span></div>
        ${pass.rows
          .slice(k * 8, k * 8 + 8)
          .map((row, i) => readout(two(k * 8 + i), num(row)))
          .join('')}</div>`,
        )
        .join('')}
    </div>
    <p>Each table uses a different prime row count. Hashing the same pattern into several tables gives it several representations. Row IDs are zero-based. Positions before the sequence use the end-of-text ID.</p>
    <div class="formula">16 rows × 128 values = 2,048 values read</div>
    <p>The 16 vectors join into one. Projections create a shared value and a key for each stream. The keys control how much to add, and a short convolution mixes in earlier positions.</p>
    <div class="sub-actions">${go('ngramVector', 'See lookup vector')}${go('matrices', 'Explore weight tables')}</div>`,
  }
}
