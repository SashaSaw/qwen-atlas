import { modelPaths } from './team-paths.js'
import { Flight } from './flight.js'
import { SceneView } from '../src/scene.js'
import { fillIcons } from '../src/icons.js'

const $ = id => document.getElementById(id)
const views = document.querySelectorAll('[data-view]')

function passFor(frame) {
  // Preserve the BF16 bits exactly in the upper half of an IEEE float.
  const raw = frame.vectors
  const bits = new Uint32Array(raw.length)
  for (let i = 0; i < raw.length; i++) bits[i] = raw[i] << 16
  const values = new Float32Array(bits.buffer)
  const vector = stage => values.subarray(2048 * stage, 2048 * (stage + 1))
  return {
    frame,
    vector,
    index: frame.pos,
    text: frame.text,
    id: frame.token,
    choices: [[frame.predicted, frame.prediction ?? '…', null]],
    layers: frame.layers.map(({ pairs, gate }, i) => {
      const ranked = [...pairs].sort((a, b) => b.w - a.w)
      const router = new Float32Array(256)
      for (const { id, w } of ranked) router[id] = w
      return {
        ids: ranked.map(p => p.id),
        scores: ranked.map(p => p.w),
        shared: gate,
        router,
        attention: vector(i + 1),
      }
    }),
    surface(p, info, l) {
      if (p.src === 'embed') return vector(0)
      if (p.src === 'output') return vector(41)
      if (p.src === 'router') return info.router
      if (p.src === 'outputMix') return vector(l + 1)
      // The expanded projections show the same input as their parent sheet.
      // An expert's fill fraction represents its share or independent gate.
      if (p.expert != null) {
        const w = p.score ?? (p.expert === 8 ? info.shared : info.scores[p.expert])
        const cells = new Float32Array(p.rows * p.cols)
        return cells.fill(1, 0, Math.round(w * cells.length))
      }
      return info.attention
    },
  }
}

export function mountScene(onView, onLayer, advance, detach) {
  let flight
  const flights = []
  fillIcons()
  let mode = 'model',
    last,
    playing = false
  const scene = new SceneView($('viewport'), id => {
    if (id.startsWith('layer-')) select('layer', Number(id.slice(6)) - 1)
    else if (id === 'overview') select('model')
    else if (id === 'stack') select('layer')
    else scene.showHover(id, true)
  })
  const paths = modelPaths(scene)
  function select(next, layer) {
    mode = next
    for (const tab of views) {
      if (tab.dataset.view === mode) tab.setAttribute('aria-current', 'page')
      else tab.removeAttribute('aria-current')
    }
    if (mode === 'flight') {
      flight ??= new Flight(onLayer, advance, detach)
      flight.dirty = true
      flight.layer = null
    } else if (flight) {
      flight.live = false
      flight.play(false)
    }
    $('tokenPairs').hidden = $('flight').hidden = mode !== 'flight'
    $('viewport').hidden = mode === 'grid' || mode === 'flight'
    $('map').hidden = mode !== 'grid'
    $('flightCamera').hidden = $('fitFlight').hidden = mode !== 'flight'
    $('home').title = mode === 'flight' ? 'Reset camera and follow token' : 'Reset camera'
    $('camera').hidden = mode === 'grid'
    $('hint').textContent =
      mode === 'flight'
        ? 'Drag to pan  ·  Scroll to zoom'
        : mode === 'grid'
          ? 'Rows 1–40  ·  Expert IDs 0–255 left to right  ·  Click a row'
          : mode === 'layer'
            ? 'Hover to inspect  ·  Expert fill shows routing weight  ·  Esc to fold'
            : 'Drag to orbit   ·   Zoom on a layer to open it   ·   Click to inspect'
    scene.clearHover()
    scene.resize()
    onView(mode, layer)
  }
  for (const tab of views)
    tab.onclick = () => select(tab.dataset.view === mode && mode === 'grid' ? 'model' : tab.dataset.view)
  $('fitFlight').onclick = () => flight.fit()
  $('out').onclick = () => (mode === 'flight' ? flight.magnify(0.812) : scene.zoom(0.812))
  $('in').onclick = () => (mode === 'flight' ? flight.magnify(1.23) : scene.zoom(1.23))
  $('home').onclick = () => (mode === 'flight' ? flight.magnify(0) : scene.reset())
  $('expand').onclick = () =>
    document.fullscreenElement ? document.exitFullscreen() : $('app').requestFullscreen()
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mode !== 'model') select('model')
  })
  let prev = performance.now()
  function animate(now) {
    const dt = Math.min(mode === 'flight' ? 1 : 0.12, (now - prev) / 1000)
    prev = now
    if (mode === 'flight') flight.tick(dt)
    else if (mode !== 'grid') {
      // The pulse is a visual clock. Each frame already contains all layers.
      if (playing && !scene.reduce) scene.phase = (scene.phase + dt * 0.42) % 1
      scene.tick(dt, now, playing, 1)
      paths.position()
    }
    requestAnimationFrame(animate)
  }
  requestAnimationFrame(animate)
  select('model')
  const draw = (frame, l, moving, team, live = false) => {
    if (frame !== last) {
      last = frame
      scene.input = passFor(frame)
    }
    if (mode === 'flight') {
      for (const lane of team) {
        if (flights[lane.slot]?.frame !== lane.frame)
          flights[lane.slot] = lane.frame === frame ? scene.input : passFor(lane.frame)
        lane.pass = flights[lane.slot]
      }
      return flight.set(scene.input, team, live, l)
    }
    paths.set(team)
    playing = moving
    scene.current = l + 1
    scene.set(mode, scene.input, l + 1, false, playing)
    scene.mark(mode === 'layer' ? l + 1 : 0)
    if (!playing) scene.phase = mode === 'layer' ? 0.75 : 0.08 + (l * 0.84) / 39
    scene.dirty = true
  }
  draw.playFromInput = () => {
    flight.seek(0)
    flight.play(true)
  }
  draw.pauseFlight = () => flight.play(false)
  draw.seekLayer = l => flight.seek(l + 1 + 0.65)
  return draw
}
