import { discard, laneY } from './team-paths.js'
import { OrthographicCamera, Vector3 } from 'three'
import { Renderer } from '../src/gl.js'
import { CanvasRenderer } from '../src/canvas.js'
import { clamp, clean, N, pct, two, VOCAB } from '../src/model.js'
import {
  bindRoutes,
  block,
  center,
  end,
  location,
  makeBlock,
  operation,
  pitch,
  stops,
} from './flight-graph.js'

const $ = id => document.getElementById(id)
const root = $('flight')
const canvas = $('flightScene')
const v = new Vector3()
const deviation = values =>
  Math.sqrt(values.reduce((sum, value) => sum + value * value, 0) / values.length) || 1
const short = text => clean(text).slice(0, 18)

export class Flight {
  constructor(onLayer, advance) {
    this.advance = advance
    this.panY = 0
    this.onLayer = onLayer

    const context = canvas.getContext('webgl2', { alpha: false, antialias: false })
    this.renderer = context ? new Renderer(canvas, context) : new CanvasRenderer(canvas)
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 2400)
    this.blocks = new Map()
    this.phase = 0
    this.zoom = 1
    this.yaw = 0.49
    this.labels = []
    this.packets = [$('packet')]
    while (this.packets.length < 4) {
      const copy = $('packet').cloneNode()
      copy.removeAttribute('id')
      copy.className = 'agent-packet'
      $('packet').after(copy)
      this.packets.push(copy)
    }
    this.play(false)
    $('playFlight').onclick = () => {
      if (this.phase >= end) this.seek(0)
      this.play(!this.running)
    }
    $('rewind').onclick = () => this.seek(0)
    $('backOp').onclick = () => this.seek(stops.findLast(t => t < this.phase - 0.0001) ?? 0)
    $('nextOp').onclick = () => this.seek(stops.find(t => t > this.phase + 0.0001) ?? end)
    $('progress').oninput = e => this.seek(Number(e.target.value))
    canvas.onpointerdown = e => {
      if (!this.scale || !e.isPrimary) return
      canvas.setPointerCapture(e.pointerId)
      this.drag = { x: e.clientX, y: e.clientY, focus: this.focus, pan: this.panY }
    }
    canvas.onpointermove = e => {
      if (!canvas.hasPointerCapture(e.pointerId) || !this.drag) return
      this.panX = clamp(
        this.drag.focus + (this.drag.x - e.clientX) / this.horizontal,
        location(0),
        location(end),
      )
      this.panY = clamp(
        this.drag.pan + (e.clientY - this.drag.y) / this.vertical,
        (-this.h * 0.4) / this.vertical,
        (this.h * 0.4) / this.vertical,
      )
      this.dirty = true
    }
    canvas.onwheel = e => {
      e.preventDefault()
      this.magnify(Math.exp(-e.deltaY * 0.002), e.offsetX)
    }
    new ResizeObserver(() => (this.dirty = true)).observe(root)
  }
  fit() {
    this.zoom = 0
    this.panX = null
    this.panY = 0
    this.dirty = true
  }
  magnify(factor, pointer) {
    if (!factor) {
      this.zoom = 1
      this.panX = null
      this.panY = 0
    } else {
      const old = Math.max(this.minimum, this.zoom)
      this.zoom = clamp(old * factor, this.minimum, 2.3)
      if (this.zoom === this.minimum) return this.fit()
      if (pointer != null && (this.panX != null || old === this.minimum)) {
        this.panX = clamp(
          this.focus + ((pointer - this.w / 2) * (1 - old / this.zoom)) / this.horizontal,
          location(0),
          location(end),
        )
      }
    }
    this.dirty = true
  }
  clearBlocks() {
    for (const g of this.blocks.values()) discard(this.renderer, g)
    this.blocks.clear()
    this.first = null
  }
  play(flag) {
    this.running = flag
    $('playFlight').textContent = flag ? 'Pause' : this.phase >= end ? 'Replay' : 'Play'
  }
  seek(t) {
    this.phase = clamp(t, 0, end)
    this.play(false)
    this.dirty = true
  }
  set(pass, lanes) {
    const sameBatch =
      this.lanes?.length === lanes.length && lanes.every((a, i) => a.frame === this.lanes[i].frame)
    if (!sameBatch) this.dirty = true
    const key = lanes.map(a => a.slot).join(',')
    if (key !== this.key) {
      this.key = key
      this.clearBlocks()
    }
    if (!sameBatch) {
      this.team = []
      for (const lane of lanes) this.team[lane.slot] = lane.pass
    }
    this.lanes = lanes
    this.multi = lanes.length > 1
    if (pass !== this.pass) {
      this.pass = pass
      if (!this.advancing && (!this.multi || !sameBatch)) this.seek(0)
      this.dirty = true
    }
  }
  tick(dt) {
    if (!this.pass || root.hidden || (!this.running && !this.dirty)) return
    if (this.running) {
      this.phase += (dt * Number($('rate').value)) / 2.5
      if (this.phase >= end) {
        this.advancing = true
        const more = this.advance()
        this.advancing = false
        if (more) this.phase -= end
        else {
          this.phase = end
          this.play(false)
        }
      }
    }
    const w = root.clientWidth,
      h = root.clientHeight
    if (!w || !h) return
    this.dirty = false
    const r = this.renderer,
      c = this.camera,
      t = this.phase
    const layer = block(t)
    if (this.layer !== layer) {
      this.layer = layer
      this.onLayer(layer - 1)
    }
    if (w !== this.w || h !== this.h) {
      this.w = w
      this.h = h
      r.size(w, h, Math.min(devicePixelRatio, 1.75))
    }
    const base = Math.min(w / 22, (h - 60) / 11)
    const cos = Math.cos(this.yaw)
    const span = location(end) - location(0)
    this.minimum = (w * 0.91) / (span * cos * base)
    const scale = (this.scale = base * Math.max(this.minimum, this.zoom))
    this.horizontal = scale * cos
    const half = w / (2 * this.horizontal)
    // Compress the long axis at distance to keep the sheets readable.
    const vertical = (this.vertical = Math.max(scale, Math.min(20, base)))
    const pad = Math.min(span / 2, Math.max(6, half * 0.92))
    const focus = (this.focus = this.panX ?? clamp(location(t), location(0) + pad, location(end) - pad))
    const overview = scale < 9
    if (this.overview !== overview) {
      this.overview = overview
      this.clearBlocks()
    }
    // Keep enough of the sheet faces in view to see their glow at a distance.
    const depth = Math.max(scale * Math.sin(this.yaw), Math.min(2.3, this.horizontal * 2.2))
    const yaw = Math.atan2(depth, this.horizontal)
    c.left = -w / Math.hypot(this.horizontal, depth) / 2
    c.right = -c.left
    c.top = this.panY + h / vertical / 2
    c.bottom = this.panY - h / vertical / 2
    c.position.set(
      focus + 1000 * Math.sin(yaw),
      (((125 * scale) / vertical) * Math.sin(this.yaw)) / Math.sin(yaw),
      1000 * Math.cos(yaw),
    )
    c.lookAt(focus, 0, 0)
    c.updateProjectionMatrix()
    c.updateMatrixWorld()
    const first = clamp(Math.ceil((focus - half - 17) / pitch) + 1, 0, N + 1)
    const last = clamp(Math.floor((focus + half + 14) / pitch) + 1, 0, N + 1)
    if (this.first !== first || this.last !== last) {
      this.first = first
      this.last = last
      const graphs = []
      for (let i = first; i <= last; i++) {
        if (!this.blocks.has(i)) this.blocks.set(i, makeBlock(i, this.lanes, overview))
        graphs.push(this.blocks.get(i))
      }
      r.load(...graphs)
      for (const [i, g] of this.blocks) {
        if (i < first - 1 || i > last + 1) {
          discard(r, g)
          this.blocks.delete(i)
        }
      }
      this.graphs = graphs
      canvas.dataset.range = first + '-' + last
    }
    for (const g of this.graphs) {
      if (g.frame === this.pass && g.team === this.team) continue
      g.team = this.team
      bindRoutes(g, this.pass, this.team)
      r.update(g, this.pass, clamp(g.index, 1, N))
      g.frame = this.pass
    }
    r.draw(c, {
      phase: t,
      time: t * 2.5,
      scale: overview ? Math.max(10, scale) : scale,
      current: layer,
      open: 1,
      playing: true,
      tracing: true,
    })
    this.annotate(t, layer)
  }
  label(text, x, y, z, color, hot = false) {
    const p = v.set(x, y, z).project(this.camera)
    const left = ((p.x + 1) * this.w) / 2,
      top = ((1 - p.y) * this.h) / 2
    const margin = 5 + text.length * 3.4
    if (left < margin || left > this.w - margin || top < 12 || top > this.h - 48) return
    const i = this.used++
    if (!this.labels[i]) {
      this.labels[i] = document.createElement('span')
      $('flightLabels').append(this.labels[i])
    }
    const el = this.labels[i]
    el.hidden = false
    if (el.textContent !== text) el.textContent = text
    el.style.transform = 'translate(' + left + 'px,' + top + 'px) translate(-50%,-50%)'
    el.style.color = color
    el.classList.toggle('lit', hot)
  }
  annotate(t, l) {
    const pass = this.pass
    this.used = 0
    root.classList.toggle('multi', this.multi)
    canvas.setAttribute(
      'aria-label',
      this.multi
        ? this.lanes
            .map(
              ({ name, pass }) =>
                name +
                ' #' +
                pass.id +
                ' · L' +
                l +
                ' ' +
                pass.layers[l - 1].ids.map(id => 'E' + id).join(' '),
            )
            .join(' · ')
        : 'Expanded decoder path from embedding through forty layers',
    )
    for (const g of this.graphs) {
      const i = g.index
      if (this.overview) {
        const stride = this.scale < 0.8 ? 10 : this.scale < 2 ? 5 : this.scale < 4 ? 2 : 1
        if (!i || i > N)
          this.label(i ? 'Output' : 'Input', location(i ? end : 0), 5.4, 0, i ? '#ffd184' : '#65ffed')
        else if (i === l || i % stride === 0 || (i === 1 && stride < 5))
          this.label('L' + two(i), center(i), i === l ? -3.8 : 3.8, 0, '#73ffee', i === l)
        continue
      }
      if (!i) {
        if (this.multi) {
          for (const { slot, color, pass } of this.lanes)
            this.label(
              short(pass.text) + ' · #' + pass.id,
              location(0),
              laneY(slot) - 0.54,
              0,
              color,
              t < 0.5,
            )
          this.label('Embedding', location(0.5), 3.1, 0, '#65ffed')
          continue
        }
        this.label(short(pass.text) + ' · #' + pass.id, location(0), -0.9, 0, '#65ffed', t < 0.5)
        this.label('Embedding · row ' + pass.id, location(0.5), 3.1, 0, '#65ffed', t >= 0.5 && t < 1)
      } else if (i > N) {
        this.label('LM head', location(N + 1.5), 3.2, 0, '#ffd184')
        if (this.multi) {
          for (const { slot, color, pass } of this.lanes)
            if (pass.choices[0][0] >= 0)
              this.label(
                short(pass.choices[0][1]),
                location(end),
                laneY(slot) - 0.54,
                0,
                color,
                t >= end - 0.5,
              )
          continue
        }
        this.label(
          pass.choices[0][0] < 0 ? 'Prompt' : short(pass.choices[0][1]),
          location(end),
          -0.9,
          0,
          '#ffd184',
          t >= end - 0.5,
        )
      } else {
        const x = center(i)
        this.label('L' + two(i), x - 10.3, 3.4, 0, '#73ffee', i === l)
        if (this.scale < 20) continue
        this.label(i % 4 ? 'DeltaNet' : 'Attention', x - 4.15, -3.45, 0, '#8bc8ff')
        this.label('Router', x + 2.75, 3.05, 0, '#ccb0ff')
        this.label('Merge', x + 10.3, -3, 0, '#ffce82')
        if (i === 2) this.label('N-grams', x - 12.13, 3.65, 0, '#85ffcd')

        for (const p of g.plates) {
          if (p.expert == null || !p.src.endsWith('up_proj')) continue
          if (this.multi && this.scale < 32 && p.slot != null) continue
          const info = (this.team[p.slot] ?? pass).layers[i - 1]
          const shared = p.expert === 8
          const title = shared ? 'Shared ' + pct(info.shared) : 'E' + info.ids[p.expert]
          this.label(
            title,
            p.x,
            p.y,
            p.z,
            shared ? '#ffd183' : p.slot != null ? p.color : '#efd9ff',
            t >= i + 0.54 && t < i + 0.84,
          )
        }
      }
    }
    for (let i = this.used; i < this.labels.length; i++) this.labels[i].hidden = true
    const title = (t >= 1 && t < N + 1 ? 'Layer ' + two(l) + ' / 40 · ' : '') + operation(t)
    $('operation').textContent = title
    const focus = this.lanes.find(a => a.frame === pass.frame)
    $('flightToken').style.color = focus?.color ?? ''
    $('flightToken').textContent = (focus ? focus.name + ' · ' : '') + short(pass.text) + ' · #' + pass.id
    $('progress').value = t
    $('progress').style.setProperty('--at', (100 * t) / end + '%')
    const handoff = t >= 1 && t < N + 1 && t - l >= 0.84
    const stage = t < 0.5 ? -1 : t < 1 ? 0 : t >= N + 1 ? N + 1 : handoff ? l + 1 : l
    // A 32 × 64 travelling sheet carries the measured vector at each boundary.
    // Travel moves its coordinates only. Its values never interpolate.
    for (const [index, packet] of this.packets.entries()) {
      const lane = this.lanes[index]
      packet.hidden = (!lane && index > 0) || !(stage === 0 || handoff || (t >= N + 1 && t < N + 1.5))
      if (packet.hidden) continue
      const source = lane?.pass ?? pass
      if (packet.stage !== stage || packet.source !== source || packet.color !== lane?.color) {
        packet.stage = stage
        packet.source = source
        packet.color = lane?.color
        packet.style.outlineColor = lane?.color ?? ''
        packet.style.boxShadow = lane ? '0 0 15px ' + lane.color + '99' : ''
        const pixels = packet.getContext('2d')
        pixels.clearRect(0, 0, 128, 256)
        const values = source.vector(stage)
        const rms = deviation(values)
        for (let j = 0; j < values.length; j++) {
          pixels.fillStyle = lane?.color ?? (values[j] < 0 ? '#b399ff' : '#61ffdf')
          pixels.globalAlpha = 0.23 + 0.77 * Math.min(1, Math.abs(values[j]) / rms)
          pixels.fillRect((j % 32) * 4, (63 - Math.floor(j / 32)) * 4, 3, 3)
        }
      }
      const u = handoff ? (t - l - 0.84) / 0.16 : stage === 0 ? (t - 0.5) * 2 : (t - N - 1) * 2
      const spread = stage === 0 ? u * u * (3 - 2 * u) : 1
      const x = handoff ? center(l) + 10.3 + 4.4 * u : location(t)
      const y = (lane ? laneY(lane.slot) * spread : 0) + (1 - spread) * 5 * (0.5 - (source.id + 0.5) / VOCAB)
      const pos = v.set(x, y, 0).project(this.camera)
      const px = ((1 + pos.x) * this.w) / 2,
        py = ((1 - pos.y) * this.h) / 2
      const size = (lane ? 0.32 : 1) * this.scale * (0.04 + 0.96 * spread)
      packet.style.transform =
        'translate(' +
        px +
        'px,' +
        py +
        'px) skewY(-13deg) scale(' +
        size * 0.009 +
        ',' +
        size * 0.017 +
        ') translate(-50%,-50%)'
      packet.style.opacity = Math.min(1, 8 * u, 8 * (1 - u))
    }
    if (stage !== this.stage || pass !== this.plotted) {
      this.plotted = pass
      this.stage = stage
      const plot = $('vectorPlot'),
        ctx = plot.getContext('2d')
      ctx.clearRect(0, 0, 2048, 72)
      plot.hidden = stage < 0
      $('vectorSource').textContent =
        stage < 0
          ? '1 token ID'
          : (stage === 0
              ? 'Embedding'
              : stage === N + 1
                ? 'LM head input'
                : 'L' + two(stage) + ' attention input') + ' · 2,048 values'
      if (stage < 0) return
      const values = pass.vector(stage)
      const rms = deviation(values)
      for (let j = 0; j < values.length; j++) {
        ctx.fillStyle = values[j] < 0 ? '#b399ff' : '#61ffdf'
        ctx.fillRect(j, 36, 1, -clamp((values[j] / rms) * 14, -36, 36))
      }
    }
  }
}
