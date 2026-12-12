import { OrthographicCamera, Vector3 } from 'three'
import { Renderer } from './gl.js'
import { CanvasRenderer } from './canvas.js'
import { makeNetwork, titleFor } from './network.js'
import { clamp, clean } from './model.js'

const home = { yaw: 0.5, pitch: 0.265, magnification: 1, x: 0, y: 0 }
const distance = (p, q) => Math.hypot(p.x - q.x, p.y - q.y)
const vec = new Vector3()
const mix = (v, to, dt) => v + (to - v) * (1 - Math.exp(-dt * 14))

export class SceneView {
  constructor(element, onSelect) {
    this.el = element
    this.canvas = element.querySelector('canvas')
    this.labels = element.querySelector('.labels')
    this.tooltip = element.querySelector('.hover')
    this.onSelect = onSelect
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 240)
    this.view = { ...home }
    this.aim = { ...home }
    this.points = new Map()
    this.variants = new Map()
    this.time = 0
    this.speed = 1
    this.dirty = true
    this.lastDraw = 0
    this.phase = 0
    this.current = 0
    this.showLabels = true
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      powerPreference: 'low-power',
    })
    this.renderer = ctx ? new Renderer(this.canvas, ctx) : new CanvasRenderer(this.canvas)
    this.lowPower = !ctx
    this.canvas.dataset.backend = ctx ? 'webgl2' : 'canvas2d'
    this.listen()
    this.observer = new ResizeObserver(() => this.resize())
    this.observer.observe(element)
    this.resize()
  }
  resize() {
    const w = this.el.clientWidth,
      h = this.el.clientHeight
    if (!w || !h) return
    this.w = w
    this.h = h
    this.renderer.size(w, h, Math.min(2, Math.max(1, devicePixelRatio), Math.sqrt(2800000 / (w * h))))
    this.cameraDirty = this.dirty = true
    if (this.graph) this.updateCamera()
  }
  reset(jump = false) {
    Object.assign(this.aim, home)
    if (this.mode === 'layer') Object.assign(this.aim, { pitch: 0.19, yaw: 0.52 })
    if (jump || this.reduce) Object.assign(this.view, this.aim)
    this.cameraDirty = this.dirty = true
  }
  zoom(factor, x = 0, y = 0) {
    const last = this.aim.magnification
    const next = clamp(last * factor, 0.47, 4.8)
    const ratio = next / last
    this.aim.x = (this.aim.x - x) * ratio + x
    this.aim.y = (this.aim.y - y) * ratio + y
    this.aim.magnification = next
    this.dirty = true
  }
  setLabels(flag) {
    this.showLabels = flag
    this.labels.hidden = !flag
    this.cameraDirty = true
  }
  set(mode, pass, layer, expertInput = false) {
    const change = this.mode !== mode
    const key = mode === 'model' ? 'model' : layer === 2 ? 'ple' : layer % 4 === 0 ? 'sparse' : 'delta'
    const rebuild = this.variant !== key
    this.variant = key
    const newData = rebuild || this.pass !== pass || (mode === 'layer' && this.layer !== layer)
    this.mode = mode
    this.pass = pass
    this.layer = layer
    if (rebuild) {
      if (!this.variants.has(key)) this.variants.set(key, makeNetwork(mode, layer))
      this.graph = this.variants.get(key)
      this.renderer.load(this.graph)
      this.labels.replaceChildren()
      for (const label of this.graph.labels) {
        if (label.element) {
          this.labels.appendChild(label.element)
          continue
        }
        const btn = (label.element = document.createElement('button'))
        btn.className = 'annotation ' + (label.side > 0 ? 'above' : 'below') + (label.token ? ' word' : '')
        btn.style.setProperty('--tint', label.color)
        btn.dataset.part = label.id || label.target.id
        btn.innerHTML = `<span class="callout">${label.token ? '' : '<i></i>'}${label.title}${label.subtitle ? ' <b>' + label.subtitle + '</b>' : ''}</span>${label.token ? '<strong></strong>' : ''}<span class="leader"></span>`
        this.labels.appendChild(btn)
      }
      this.clearHover()
      if (change) this.reset(true)
    }
    // The overview normally shows all forty attention inputs. Swap just
    // the active sheet while playback is on its expert-input stage.
    this.expertInput = expertInput
    if (mode === 'model') {
      const changed = []
      for (const p of this.graph.plates) {
        if (!p.layer) continue
        const selected = expertInput && p.layer === layer
        if (p.expertInput !== selected) changed.push(p.layer)
        p.expertInput = selected
      }
      if (!newData && changed.length) this.renderer.update(pass, layer, changed)
    }
    if (newData) {
      this.renderer.update(pass, layer)
      for (const label of this.graph.labels) {
        if (label.token) {
          const t = label.token === 'input' ? pass.text : pass.choices[0][1]
          label.element.querySelector('strong').textContent = clean(t)
          label.element.setAttribute('aria-label', label.title + ' ' + clean(t))
        }
      }
      this.cameraDirty = this.dirty = true
    }
  }
  mark(layer) {
    const btn = this.labels.querySelector('[data-part="stack"]')
    if (!btn || btn.dataset.active === String(layer)) return
    btn.dataset.active = layer
    this.activeSheet = layer ? this.graph.plates.find(p => p.layer === layer) : null
    btn.style.setProperty('--tint', this.activeSheet?.color ?? '#a999ff')
    this.cameraDirty = true
    btn.querySelector('.callout').innerHTML = layer
      ? `<i></i> Layer ${String(layer).padStart(2, '0')} <b>/ 40</b>`
      : '<i></i>Decoder <b>× 40</b>'
  }
  updateCamera() {
    const { w, h, view: v, camera } = this
    const narrow = w < 630,
      layer = this.mode === 'layer'
    const margin = narrow ? 20 : 40
    const extra = layer ? 9.95 : 9.06
    const room = Math.min((w - margin * 2) / 22.05, (h - (narrow ? 50 : 78)) / extra)
    this.scale = Math.max(8, room) * v.magnification
    const width = w / this.scale,
      height = h / this.scale
    camera.left = -width / 2 - v.x / this.scale
    camera.right = width / 2 - v.x / this.scale
    camera.top = height / 2 + v.y / this.scale
    camera.bottom = -height / 2 + v.y / this.scale
    camera.position.set(
      70 * Math.sin(v.yaw) * Math.cos(v.pitch),
      70 * Math.sin(v.pitch),
      70 * Math.cos(v.yaw) * Math.cos(v.pitch),
    )
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    this.projectLabels()
  }
  screen(x, y, z) {
    vec.set(x, y, z).project(this.camera)
    return { x: ((vec.x + 1) * this.w) / 2, y: ((1 - vec.y) * this.h) / 2 }
  }
  projectLabels() {
    if (!this.showLabels || !this.graph) return
    const narrow = this.w < 650,
      micro = this.w < 490
    const boxes = []
    const layer = this.mode === 'layer'
    // Avoid stacked labels in edge-on views. All stages remain accessible
    // by picking their 3D sheet and from the inspector.
    const items = [...this.graph.labels].sort((a, b) => Number(!!b.token) - Number(!!a.token))
    for (const item of items) {
      const { target: p, element: el, side } = item
      const hideSmall = layer && narrow && ['mix', 'moeMix', 'attnOut', 'shared', 'collect'].includes(p.id)
      if (hideSmall) {
        el.hidden = true
        continue
      }
      const sheet = !narrow && item.id === 'stack' && this.activeSheet
      const { x, y } = this.screen(
        sheet ? sheet.x : (item.x ?? p.x),
        p.y + ((sheet ? sheet.h * 1.085 : p.h) / 2) * side,
        p.z,
      )
      const desired = item.token && narrow ? 47 : (item.length || 32) * (micro ? 0.76 : narrow ? 0.84 : 1)
      const width = item.token ? (micro ? 72 : 112) : item.title.length * 7 + (item.subtitle ? 52 : 23)
      const size = (item.token ? 58 : 24) * (micro ? 0.82 : 1)
      const px = clamp(x, width / 2 + 2, this.w - width / 2 - 2)
      const py = clamp(y - side * desired, size / 2 + 5, this.h - size / 2 - 5)
      const left = px - width / 2,
        top = py - size / 2
      const overlap = boxes.some(
        ([a, b, c, d]) => left < c + 5 && left + width > a - 5 && top < d + 6 && top + size > b - 6,
      )
      el.hidden = overlap || Math.abs(x - px) > 50 || (y - py) * side < size / 2
      if (el.hidden) continue
      boxes.push([left, top, left + width, top + size])
      el.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) translate(-50%,-50%)`
      el.style.setProperty('--stem', Math.max(0, Math.abs(y - py) - size / 2 - 2) + 'px')
    }
  }
  tick(dt, now, playing, speed) {
    if (!this.graph || !this.w || !this.h) return
    for (const key of Object.keys(home)) {
      const delta = Math.abs(this.view[key] - this.aim[key])
      if (delta > 0) {
        this.view[key] =
          this.reduce || delta < 0.0002 ? this.aim[key] : mix(this.view[key], this.aim[key], dt)
        this.cameraDirty = this.dirty = true
      }
    }
    if (!this.reduce) this.time += dt * (playing ? speed : 0.34)
    if (!this.dirty && (this.reduce || now - this.lastDraw < (this.lowPower ? 66 : playing ? 15 : 32))) return
    if (this.cameraDirty) this.updateCamera()
    this.renderer.draw(this.camera, {
      time: this.time,
      phase: this.phase,
      current: this.current,
      scale: this.scale,
      playing,
      hover: this.hover,
    })
    this.lastDraw = now
    this.cameraDirty = this.dirty = false
  }
  selectPart(event) {
    if (!this.graph) return null
    const box = this.canvas.getBoundingClientRect()
    const x = event.clientX - box.left,
      y = event.clientY - box.top
    for (const bead of this.graph.dots) {
      if (bead.id && distance(this.screen(...bead.p), { x, y }) < 18) return bead.id
    }
    return this.renderer.select((2 * x) / this.w - 1, 1 - (2 * y) / this.h, this.camera)?.id
  }
  clearHover() {
    this.hover = null
    this.canvas.style.cursor = ''
    this.tooltip.hidden = true
    this.dirty = true
  }
  listen() {
    const canvas = this.canvas
    canvas.addEventListener(
      'wheel',
      e => {
        e.preventDefault()
        const r = canvas.getBoundingClientRect()
        this.zoom(
          Math.exp(-clamp(e.deltaY, -100, 100) * 0.0019),
          e.clientX - r.left - this.w / 2,
          e.clientY - r.top - this.h / 2,
        )
        this.clearHover()
      },
      { passive: false },
    )
    canvas.addEventListener('contextmenu', e => e.preventDefault())
    canvas.addEventListener('pointerdown', e => {
      this.clearHover()
      canvas.setPointerCapture(e.pointerId)
      this.points.set(e.pointerId, { x: e.clientX, y: e.clientY })
      this.start = {
        x: e.clientX,
        y: e.clientY,
        pan: e.button > 0 || e.shiftKey,
        moved: this.points.size > 1,
      }
      canvas.style.cursor = 'grabbing'
    })
    canvas.addEventListener('pointermove', e => {
      if (this.points.has(e.pointerId)) {
        const old = this.points.get(e.pointerId)
        const point = { x: e.clientX, y: e.clientY }
        const dx = point.x - old.x,
          dy = point.y - old.y
        if (distance(point, this.start) > 4) this.start.moved = true
        if (this.points.size > 1) {
          const other = [...this.points.values()].find(p => p !== old)
          this.zoom(distance(point, other) / Math.max(1, distance(old, other)))
          this.aim.x += dx / 2
          this.aim.y += dy / 2
        } else if (this.start.pan) {
          this.aim.x += dx
          this.aim.y += dy
        } else if (this.start.moved) {
          this.aim.yaw -= dx * 0.007
          this.aim.pitch = clamp(this.aim.pitch + dy * 0.006, -1.44, 1.44)
        }
        this.points.set(e.pointerId, point)
        this.dirty = true
      } else if (e.pointerType !== 'touch') {
        const id = this.selectPart(e)
        if (!id) return this.clearHover()
        this.hover = id
        this.dirty = true
        canvas.style.cursor = 'pointer'
        const r = canvas.getBoundingClientRect()
        this.tooltip.textContent = titleFor(id, this.pass, this.layer)
        this.tooltip.hidden = false
        this.tooltip.style.left = clamp(e.clientX - r.left, 117, this.w - 117) + 'px'
        this.tooltip.style.top = Math.max(45, e.clientY - r.top) + 'px'
      }
    })
    canvas.addEventListener('pointerleave', () => this.clearHover())
    canvas.addEventListener('pointerup', e => {
      const id =
        this.points.has(e.pointerId) && !this.start.moved && !this.start.pan ? this.selectPart(e) : null
      this.points.delete(e.pointerId)
      this.clearHover()
      if (id) this.onSelect(id)
    })
    canvas.addEventListener('pointercancel', e => {
      this.points.delete(e.pointerId)
      this.clearHover()
    })
    this.labels.addEventListener('click', e => {
      const item = e.target.closest('button')
      if (item) this.onSelect(item.dataset.part)
    })
    this.labels.addEventListener('pointerover', e => {
      this.hover = e.target.closest('button')?.dataset.part
      this.dirty = true
    })
    this.labels.addEventListener('pointerout', () => this.clearHover())
    canvas.addEventListener('webglcontextrestored', () => {
      this.renderer.clear()
      this.variant = this.mode = ''
      this.set(this.graph.mode, this.pass, this.layer, this.expertInput)
      this.resize()
    })
  }
}
