import { openRecording } from './recording.js'
import { frameAt, paintActivity, recordSpeed } from './activity.js'
import { monitorMemory, RunMetrics } from './metrics.js'
import { mountScene } from './scene.js'
const $ = id => document.getElementById(id)
const sessionKey = document.querySelector('meta[name=atlas]').content
if (sessionKey) monitorMemory(sessionKey)
const names = ['Engineer', 'Scientist', 'Designer', 'Strategist', 'Lead']
const colors = ['#54e4cf', '#86adff', '#c9a0ff', '#ffc378', '#ff99bf']
const fmt = n => n.toLocaleString('en-US')
const percent = n => (n * 100).toFixed(2) + '%'
const map = $('map'),
  ctx = map.getContext('2d')
const inventory = await fetch('./manifest.json').then(r => r.json())
const recording = sessionKey
  ? null
  : await openRecording(inventory).catch(err => {
      $('error').textContent = err.message
      $('status').textContent = 'Unavailable'
      throw err
    })
let loading = null,
  resident = []
const expertSize = inventory.counts.expert / 10240
const fixed = inventory.counts.fixed
const perToken = fixed + 320 * expertSize + 2048 + 16 * 128
let agents,
  selected,
  following,
  grid = false,
  flying = false,
  running = false,
  autoFlight = false,
  trace,
  seen,
  tokens,
  lookups,
  pending = false,
  gridRowHeight = 0
let teamPaths = true,
  view,
  layer = 19,
  replayTimer
for (let i = 1; i <= 40; i++) $('layer').add(new Option(i, i - 1))
$('layer').value = layer

function addAgent(i) {
  const card = document.createElement('button')
  card.className = 'card'
  card.style.setProperty('--tone', colors[i])
  card.innerHTML =
    '<div class="cardtop"><strong>' +
    names[i] +
    '</strong><span class="right state">Waiting</span><span class="rate">— tok/s</span></div><div class="answer">No output yet</div>'
  const strip = document.createElement('div')
  strip.className = 'strip'
  for (let j = 0; j < 8; j++) strip.append(document.createElement('i'))
  card.append(strip)
  card.onclick = () => {
    const sameBatch = (selected === 4) === (i === 4)
    selected = i
    if (!following && !sameBatch) {
      stopReplay()
      $('cursor').max = Math.max(0, agents[i].frames.length - 1)
      $('cursor').value = 0
    }
    schedule()
  }
  $('cards').append(card)
  agents[i] = { card, frames: [], length: 0, generated: 0 }
}
function stopReplay() {
  clearInterval(replayTimer)
  replayTimer = null
  $('replay').textContent = recording ? 'Replay run' : 'Replay'
}
function reset() {
  stopReplay()
  $('cards').replaceChildren()
  agents = []
  selected = 0
  following = true
  trace = []
  seen = new Set()
  tokens = new Set()
  lookups = new Set()
  for (let i = 0; i < Number($('agents').value); i++) addAgent(i)
  metrics = new RunMetrics()
  $('outputTotal').textContent = '0'
  $('longest').hidden = true
  $('speedLabel').textContent = 'Output tok/s'
  $('speedLabel').parentElement.title = 'Combined output in the preceding second of the current phase'
  $('rows').textContent = '0'
  $('speed').textContent = '—'
  $('coverage').textContent = '0 / 10,240'
  $('unique').textContent = '—'
  $('save').disabled = true
  schedule()
}
function decode(routes, record = true) {
  const data = Uint8Array.from(atob(routes), c => c.charCodeAt(0))
  const ids = new Int32Array(data.buffer),
    weights = new Float32Array(data.buffer)
  return Array.from({ length: 40 }, (_, l) => {
    const base = l * 17
    const pairs = Array.from({ length: 8 }, (_, j) => {
      const id = ids[base + j]
      if (record) seen.add(l * 256 + id)
      return { id, w: weights[base + 8 + j] }
    })
    return { pairs, gate: weights[base + 16] }
  })
}
let offset, metrics, processed
function receive(e) {
  if (e.error) throw Error(e.error)
  const { vectors, ...entry } = e
  trace.push(entry)
  if (e.complete) {
    $('speedLabel').textContent = 'Peak output tok/s'
    $('speedLabel').parentElement.title = 'Highest token count in a one-second window across both phases'
    $('speed').textContent = fmt(metrics.peak)
    $('longest').hidden = false
    $('maxOutput').textContent = fmt(metrics.longest)
    return
  }
  if (e.phase) {
    offset = e.phase === 'team' ? 0 : 4
    metrics.beginPhase()
    if (offset) {
      addAgent(4)
      if (following) selected = 4
    }
    e.lengths.forEach((n, i) => {
      agents[offset + i].length = n
      agents[offset + i].card.title = e.prompts[i]
    })
    $('status').textContent = offset ? 'Lead synthesis' : 'Team running'
    $('speed').textContent = '—'
    schedule()
    return
  }
  const i = offset + e.agent,
    a = agents[i]
  const layers = decode(e.routes)
  tokens.add(e.token)
  e.lookups.forEach((v, h) => lookups.add(h + ':' + v))
  const produced = recordSpeed(a, e)
  a.frames.push({
    ...entry,
    count: a.generated,
    rate: a.rate,
    layers,
    ...(recording ? { row: processed } : { vectors: decodeVectors(vectors) }),
  })
  if (produced) {
    $('speed').textContent = fmt(metrics.output(e.elapsed, a.generated))
    $('outputTotal').textContent = fmt(metrics.total)
  }
  $('rows').textContent = fmt(++processed)
  $('coverage').textContent = fmt(seen.size) + ' / 10,240'
  const total = fixed + seen.size * expertSize + tokens.size * 2048 + lookups.size * 128
  $('unique').textContent = (total / 1e9).toFixed(3) + 'B'
  $('unique').title = fmt(total) + ' logical weights across all agents so far'
  schedule()
}
function schedule() {
  if (!pending) {
    pending = true
    requestAnimationFrame(render)
  }
}
function focusTeam() {
  const common = Math.min(...agents.slice(0, 4).map(a => a.frames.length)) - 1
  if (common < 0 || agents.length < 2) return
  if (selected === 4 || Number($('cursor').value) > common) {
    selected = 0
    $('cursor').max = agents[0].frames.length - 1
    $('cursor').value = common
  }
}
$('teamPaths').onclick = () => {
  teamPaths = !teamPaths
  $('teamPaths').setAttribute('aria-pressed', teamPaths)
  $('teamPaths').textContent = teamPaths ? 'All paths' : 'Solo'
  if (teamPaths && !following) focusTeam()
  schedule()
}
// Pause the visual clock on an uncached step. An older fetch must never
// replace the user's current selection after a scrub or agent change.
function installVectors(frames, values) {
  for (const f of resident) delete f.vectors
  resident = frames
  frames.forEach((f, i) => (f.vectors = values[i]))
  loading = null
  $('status').textContent = 'Recorded run'
}
function prepareFrames(frames) {
  if (frames.every(f => f.vectors)) {
    loading = null
    $('status').textContent = 'Recorded run'
    return true
  }
  const cached = recording.cached(frames)
  if (cached) {
    installVectors(frames, cached)
    return true
  }
  const key = frames.map(f => f.row).join(',')
  if (loading === key) return false
  loading = key
  $('status').textContent = 'Loading vectors'
  recording
    .vectors(frames)
    .then(values => {
      if (loading !== key) return
      installVectors(frames, values)
      schedule()
    })
    .catch(err => {
      if (loading !== key) return
      $('error').textContent = err.message + ' Reload to retry.'
      $('status').textContent = 'Unavailable'
      stopReplay()
    })
  return false
}
function showTokenPairs(lanes, f) {
  const pairs = $('tokenPairs')
  const inputs = lanes.length
    ? lanes
    : [
        {
          slot: selected,
          name: f === preview ? 'Preview' : names[selected],
          color: colors[selected],
          frame: f,
        },
      ]
  if (
    pairs.children.length === inputs.length &&
    inputs.every(({ frame }, i) => pairs.children[i].frame === frame)
  )
    return
  pairs.replaceChildren(
    ...inputs.map(({ frame, slot, name, color }) => {
      const card = document.createElement('div')
      card.frame = frame
      card.style.setProperty('--tone', color)
      const generated = frame.predicted >= 0
      const phase = !generated ? 'Prompt' : frame.pos === agents[slot].length - 1 ? 'First output' : 'Decode'
      card.innerHTML =
        '<div><strong></strong><span></span></div><div><code></code><b>→</b><code></code></div>'
      card.querySelector('strong').textContent = name
      card.querySelector('span').textContent = frame === preview ? 'Warm-up' : phase
      const [input, output] = card.querySelectorAll('code')
      function show(el, label, text, id) {
        el.textContent = JSON.stringify(text)
        const number = document.createElement('small')
        number.textContent = label + ' #' + id
        el.append(number)
        el.title = label + ' ' + JSON.stringify(text) + ' #' + id
      }
      show(input, 'In', frame.text, frame.token)
      if (generated) show(output, 'Out', frame.prediction, frame.predicted)
      else output.textContent = 'No output'
      return card
    }),
  )
}
function render() {
  pending = false
  const team = agents.slice(0, 4)
  const together = teamPaths && selected !== 4 && team.length > 1 && ['model', 'flight'].includes(view)
  // Wait for the last active slot of a streamed batch before advancing.
  const active = team.filter(a => !a.frames.at(-1)?.done)
  if (together && following && active.length && agents[selected].frames.at(-1)?.done)
    selected = team.indexOf(active[0])
  // Start at the earliest sampled output, even if several batches arrived
  // together. Wait for all specialist rows at that position.
  let startFlight = false
  if (autoFlight && flying && following && team[0].length) {
    const first = Math.min(...team.map(a => a.length)) - 1
    if (team.every(a => a.frames[first])) {
      autoFlight = false
      startFlight = true
      following = false
      selected = teamPaths ? 0 : team.findIndex(a => a.length === first + 1)
      $('cursor').max = agents[selected].frames.length - 1
      $('cursor').value = first
    }
  }
  const agent = agents[selected],
    frames = agent.frames,
    n = frames.length
  $('cursor').max = Math.max(n - 1, 0)
  const ready = together && following && active.length ? Math.min(...active.map(a => a.frames.length)) : n
  if (following) $('cursor').value = ready - 1
  const j = Number($('cursor').value),
    f = ready ? frames[j] : null
  if (recording && f) {
    const step = selected === 4 ? [f] : team.map(a => a.frames[j]).filter(Boolean)
    if (!prepareFrames(step)) return
    if (replayTimer || (flying && $('playFlight').textContent === 'Pause')) recording.prefetch(f)
  }
  const lanes =
    together && f
      ? team
          .map((a, i) => ({ frame: a.frames[j], color: colors[i], name: names[i], slot: i }))
          .filter(a => a.frame?.pos === f.pos)
      : []
  $('teamPaths').hidden = !f || team.length < 2 || !['model', 'flight'].includes(view)
  if (selected === 4) $('teamPaths').hidden = true
  agents.forEach((a, i) => {
    a.card.classList.toggle('active', selected === i)
    const strip = a.card.lastElementChild
    const recent = frameAt(
      a.frames,
      i,
      selected,
      ready ? j : -1,
      following && (!together || !active.length || i === 4),
    )
    paintActivity(a, recent, !following)
    strip.hidden = !recent
    if (!recent) return
    strip.title = (following ? 'Latest' : 'Replay') + ' input · layer ' + (layer + 1) + ' · IDs 0–255'
    recent.layers[layer].pairs.forEach(({ id, w }, k) => {
      const dot = strip.children[k]
      dot.style.left = (id / 256) * 100 + '%'
      dot.style.opacity = Math.min(1, 0.35 + w * 4)
      dot.title = 'Expert ' + id + ' · ' + percent(w)
    })
  })
  $('cursor').style.setProperty('--progress', percent(j / Math.max(1, n - 1)))
  $('position').textContent = (n ? j + 1 : 0) + ' / ' + n
  $('follow').textContent = following ? 'Pause' : 'Latest'
  $('replay').disabled = !n
  $('replay').hidden = flying
  $('follow').hidden = flying || !!recording
  $('stripLabel').textContent =
    (following ? 'Latest' : 'Replay') + ' routes · Layer ' + (layer + 1) + ' · Experts 0–255'
  $('subject').textContent = f ? names[selected] : 'Preview'
  $('subject').style.color = colors[selected]
  $('stage').textContent = f
    ? lanes.length > 1
      ? lanes.length + ' tokens · Step ' + (j + 1)
      : (j < agent.length ? 'Prompt' : 'Decode') + ' · 320 selections'
    : 'The quick brown fox · warm-up'
  const live = flying && running && following
  const waiting = flying && running && !f
  $('autoFlight').hidden = !!recording || running
  $('liveFlight').hidden = !flying || !running
  $('liveFlight').setAttribute('aria-pressed', live)
  $('liveFlight').textContent = live ? 'Live' : 'Go live'
  $('liveFlight').title = live
    ? 'Freeze this token while inference continues'
    : 'Show the newest complete inference step'
  $('flightWait').hidden = !waiting
  if (waiting) {
    $('subject').textContent = names[selected]
    $('stage').textContent = 'Waiting for input'
    $('tokenPairs').replaceChildren()
    drawScene.pauseFlight()
  }
  const inspected = f || (flying && !waiting ? preview : null)
  if (flying && inspected) showTokenPairs(lanes, inspected)
  $('token').textContent = inspected
    ? JSON.stringify(inspected.text) +
      ' #' +
      inspected.token +
      (inspected.predicted >= 0
        ? ' → ' + (flying ? JSON.stringify(inspected.prediction) + ' ' : '') + '#' + inspected.predicted
        : '')
    : 'Waiting for input'
  $('token').title = $('token').textContent
  $('routes').replaceChildren()
  $('shared').textContent = inspected ? 'Shared gate ' + percent(inspected.layers[layer].gate) : ''
  updateIndices(inspected)
  $('counts').textContent = inspected
    ? fmt(perToken) + ' logical parameters per input · Inspect tensors'
    : 'Parameter accounting'
  $('info').textContent = inspected
    ? 'Model layer ' +
      layer +
      ' (zero-based) · model.layers.' +
      layer +
      '.mlp.switch_mlp.{gate_proj,up_proj,down_proj}.weight, sliced on axis 0 at the expert IDs above. Each selects ' +
      fmt(expertSize) +
      ' weights. Includes ' +
      fmt(fixed) +
      ' fixed text weights, one embedding row and 16 n-gram rows. Counts describe logical tensor selection, not physical reads or influence. Team totals include all live agents even when paused.'
    : ''
  $('lookups').textContent = inspected
    ? 'Input row ' + inspected.token + ' · N-gram rows by head (0–15) · ' + inspected.lookups.join(', ')
    : ''
  if (inspected)
    for (const { id, w } of [...inspected.layers[layer].pairs].sort((a, b) => b.w - a.w)) {
      const el = document.createElement('div')
      el.className = 'route'
      el.innerHTML = 'E' + id + '<span>' + percent(w) + '</span><div></div>'
      el.lastChild.style.width = percent(w)
      el.lastChild.style.background = colors[selected]
      $('routes').append(el)
    }
  if (waiting) return
  if (grid) drawGrid(f || preview)
  else
    drawScene(
      f || preview,
      layer,
      !!replayTimer || (running && following && !!f && !f.done),
      lanes.length > 1 ? lanes : [],
      live,
    )
  if (startFlight) drawScene.playFromInput()
}

function updateIndices(frame) {
  $('indices').hidden = !frame
  if (!frame) return
  const ids = frame.layers[layer].pairs.map(p => p.id)
  const select = $('expertId')
  if (select.dataset.ids !== ids.join(',')) {
    const old = select.value
    select.replaceChildren(...ids.map(id => new Option('E' + id, id)), new Option('Shared', 'shared'))
    select.dataset.ids = ids.join(',')
    if (old === 'shared' || ids.includes(Number(old))) select.value = old
  }
  showIndices()
}
function showIndices() {
  const fields = [$('inputIdx'), $('hiddenIdx'), $('outputIdx')]
  if (fields.some(el => !el.value || !el.validity.valid)) {
    $('weightPath').textContent = 'Use indices 0–2047 for input and output and 0–511 for hidden.'
    return
  }
  const [i, h, o] = fields.map(el => el.valueAsNumber)
  const expert = $('expertId').value
  const prefix = expert === 'shared' ? 'shared_expert' : 'switch_mlp'
  const slice = expert === 'shared' ? '' : expert + ', '
  $('weightPath').textContent =
    'model.layers.' +
    layer +
    '.mlp.' +
    prefix +
    '  ·  gate_proj.weight[' +
    slice +
    h +
    ', ' +
    i +
    '] and up_proj.weight[' +
    slice +
    h +
    ', ' +
    i +
    '] → SwiGLU → down_proj.weight[' +
    slice +
    o +
    ', ' +
    h +
    ']'
}
$('indices').oninput = showIndices
function decodeVectors(encoded) {
  const bytes = Uint8Array.fromBase64
    ? Uint8Array.fromBase64(encoded)
    : Uint8Array.from(atob(encoded), c => c.charCodeAt(0))
  return new Uint16Array(bytes.buffer, bytes.byteOffset, 42 * 2048)
}
const preview = recording ? null : await fetch('/preview.json').then(r => r.json())
if (preview) {
  preview.layers = decode(preview.routes, false)
  preview.vectors = decodeVectors(preview.vectors)
}
const drawScene = mountScene(
  (mode, l) => {
    if (flying && mode !== 'flight' && !agents?.[selected]?.frames.length) following = true
    if (mode !== 'flight') autoFlight = false
    view = mode
    if (mode === 'flight' && !running && following && teamPaths) focusTeam()
    flying = mode === 'flight'
    if (flying) {
      stopReplay()
      if (!running) following = false
    }
    grid = mode === 'grid'
    if (l != null) {
      layer = l
      $('layer').value = l
    }
    schedule()
  },
  l => {
    layer = l
    $('layer').value = l
    schedule()
  },
  () => {
    if (loading !== null) return null
    const advanced = advanceToken(teamPaths)
    if (!advanced) return advanced
    // Commit the next token and all its agent cards before drawing the new flight.
    render()
    return true
  },
  () => {
    following = false
    schedule()
  },
)
$('fromFirst').onchange = () => {
  if ($('fromFirst').checked && $('rate').value === '1') $('rate').value = '105'
}
$('liveFlight').onclick = () => {
  if (!running || !flying) return
  autoFlight = false
  following = !following
  if (following) {
    drawScene.pauseFlight()
    if (agents[4]) selected = 4
  }
  schedule()
}
function drawGrid(frame) {
  const W = map.clientWidth,
    H = map.clientHeight,
    dpr = Math.min(devicePixelRatio, 2)
  map.width = W * dpr
  map.height = H * dpr
  ctx.scale(dpr, dpr)
  ctx.font = '11px Plex, monospace'
  const tone = colors[selected],
    dx = (W - 50) / 256,
    h = (gridRowHeight = (H - 24) / 40)
  for (let l = 0; l < 40; l++) {
    const y = 12 + l * h
    ctx.fillStyle = l === layer ? tone + '36' : '#172740'
    ctx.fillRect(34, y, dx * 256, h - 0.6)
    for (const { id, w } of frame.layers[l].pairs) {
      ctx.fillStyle = tone
      ctx.globalAlpha = Math.min(1, 0.38 + 3 * w)
      ctx.fillRect(34 + id * dx, y, Math.max(1, dx - 0.25), h - 0.5)
    }
    ctx.globalAlpha = 1
    if (l === layer || !l || (l + 1) % 5 === 0) {
      ctx.fillStyle = l === layer ? tone : '#96abc8'
      ctx.fillText(l + 1, 7, y + h / 2 + 3)
    }
  }
}
map.onclick = e => {
  layer = Math.max(0, Math.min(39, Math.floor((e.offsetY - 12) / gridRowHeight)))
  $('layer').value = layer
  schedule()
}
$('layer').onchange = e => {
  layer = Number(e.target.value)
  if (flying) drawScene.seekLayer(layer)
  schedule()
}
$('cursor').oninput = () => {
  stopReplay()
  following = false
  schedule()
}
$('prev').onclick = () => {
  stopReplay()
  following = false
  $('cursor').stepDown()
  schedule()
}
$('next').onclick = () => {
  stopReplay()
  following = false
  $('cursor').stepUp()
  schedule()
}
$('follow').onclick = () => {
  stopReplay()
  following = !following
  schedule()
}
$('replay').onclick = () => {
  if (replayTimer) {
    stopReplay()
    schedule()
    return
  }
  if (!agents[selected].frames.length) return
  if (selected === 4) selected = 0
  following = false
  $('cursor').value = 0
  $('replay').textContent = 'Stop'
  schedule()
  replayTimer = setInterval(() => {
    if (loading !== null) return
    if (!advanceToken(true)) stopReplay()
    schedule()
  }, 120)
}
function advanceToken(team) {
  let next = Number($('cursor').value) + 1,
    target = selected
  if (next >= agents[selected].frames.length) {
    if (!team || selected === 4) return false
    const peer = agents.findIndex((a, i) => i < 4 && a.frames.length > next)
    if (peer >= 0) target = peer
    else if (agents[4]?.frames.length) {
      target = 4
      next = 0
    } else return running && flying ? null : false
  }
  if (
    running &&
    flying &&
    team &&
    target !== 4 &&
    agents.slice(0, 4).some(a => !a.frames[next] && !a.frames.at(-1)?.done)
  )
    return null
  if (recording && flying) {
    const step =
      target === 4
        ? [agents[4].frames[next]]
        : agents
            .slice(0, 4)
            .map(a => a.frames[next])
            .filter(Boolean)
    // Keep the playhead and token readout on the same recorded row while
    // waiting for network data. A paused flight can resume from this point.
    if (!recording.cached(step)) {
      $('status').textContent = 'Loading vectors'
      const request = (loading = recording.vectors(step))
      request
        .then(() => {
          if (loading !== request) return
          loading = null
          $('status').textContent = 'Recorded run'
        })
        .catch(err => {
          if (loading !== request) return
          loading = null
          $('status').textContent = 'Unavailable'
          $('error').textContent = err.message
          drawScene.pauseFlight()
        })
      return null
    }
  }
  selected = target
  $('cursor').max = agents[selected].frames.length - 1
  $('cursor').value = next
  return true
}
$('save').onclick = () => {
  const a = document.createElement('a')
  a.download = 'atlas-' + Date.now() + '.ndjson'
  a.href = URL.createObjectURL(new Blob([trace.map(e => JSON.stringify(e)).join('\n') + '\n']))
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
if (!recording)
  document.querySelector('form').onsubmit = async event => {
    event.preventDefault()
    if (running) return
    if (flying) drawScene.pauseFlight()
    running = true
    autoFlight = flying && $('fromFirst').checked
    processed = 0
    reset()
    $('error').textContent = ''
    $('status').textContent = 'Starting'
    const controls = document.querySelectorAll('form input,form button,form select')
    controls.forEach(el => (el.disabled = true))
    try {
      const response = await fetch('/run', {
        method: 'POST',
        headers: {
          'X-Atlas-Session': sessionKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          brief: $('brief').value,
          agents: $('agents').value,
          limit: $('limit').value,
          synthesize: $('lead').checked,
        }),
      })
      if (!response.ok)
        throw Error(
          response.status === 409
            ? 'A team is already running. Wait for it to finish.'
            : 'Reload Atlas and try again.',
        )
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader()
      let buffer = ''
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        const lines = (buffer + value).split('\n')
        buffer = lines.pop()
        for (const line of lines) receive(JSON.parse(line))
      }
      if (!trace.at(-1)?.complete) throw Error('Stream ended early.')
      $('status').textContent = 'Complete'
    } catch (err) {
      $('error').textContent = err.message
      $('status').textContent = 'Stopped'
    } finally {
      if (flying && following) render()
      running = false
      autoFlight = false
      if (flying) following = false
      schedule()
      controls.forEach(el => (el.disabled = false))
      $('save').disabled = !processed
    }
  }
new ResizeObserver(schedule).observe(map)
reset()
if (recording) {
  processed = 0
  for (const e of recording.events) receive(e)
  following = false
  selected = 0
  $('cursor').max = agents[0].frames.length - 1
  $('cursor').value = Math.min(
    ...agents.slice(0, 4).map(a => a.frames.length - 1),
    Math.max(...agents.slice(0, 4).map(a => a.length)) + 15,
  )
  $('save').disabled = false
  $('rate').value = '105'
  const summary = document.createElement('div')
  summary.className = 'recorded-brief'
  const note = document.createElement('span')
  note.textContent = 'Recorded on Mac · ' + Math.round(inventory.bytes / 1e6) + ' MB for full replay'
  summary.append(inventory.settings.brief, note)
  $('error').before(summary)
} else {
  $('start').disabled = false
  $('status').textContent = 'Ready'
}
if (location.hash === '#flight') $('flightTab').click()
