import { clean, N, VOCAB } from '../src/model.js'
import { center, end, location, stages } from './flight-graph.js'

// Project onto the same camera as the sheets. Lane spacing is illustrative,
// while row positions and expert selections come from the trace.
export class TeamPaths {
  constructor(root, before) {
    this.root = root
    this.canvas = document.createElement('canvas')
    this.canvas.className = 'team-paths'
    this.canvas.hidden = true
    root.insertBefore(this.canvas, before)
    this.ctx = this.canvas.getContext('2d')
  }
  draw(lanes, w, h, t, project, graphs) {
    const visible = lanes.length > 1
    this.root.classList.toggle('multi', visible)
    this.canvas.hidden = !visible
    if (!visible || !w || !h) return
    const c = this.ctx,
      d = Math.min(devicePixelRatio, 2)
    if (this.canvas.width !== Math.round(w * d) || this.canvas.height !== Math.round(h * d)) {
      this.canvas.width = Math.round(w * d)
      this.canvas.height = Math.round(h * d)
    }
    c.setTransform(d, 0, 0, d, 0, 0)
    c.clearRect(0, 0, w, h)
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = 'bold 11px monospace'
    const labels = [],
      dots = [],
      description = []
    for (const { frame: f, slot, color, name } of lanes) {
      const y = (1.5 - slot) * (graphs ? 1.48 : 1.08)
      const start = clean(f.text).slice(0, 10),
        output = clean(f.prediction ?? '').slice(0, 10)
      description.push(name + ' #' + f.token)
      const wire = (a, b, from, to, width = 2.1) => {
        const dx = b.x - a.x,
          dy = b.y - a.y
        c.beginPath()
        c.moveTo(a.x, a.y)
        c.bezierCurveTo(a.x + dx / 3, a.y, b.x - dx / 3, b.y, b.x, b.y)
        c.strokeStyle = '#040915ba'
        c.lineWidth = width + 2
        c.stroke()
        c.strokeStyle = color
        c.globalAlpha = width < 2 ? 0.67 : 0.94
        c.lineWidth = width
        c.stroke()
        c.globalAlpha = 1
        if (t >= from && (t < to || (t === end && to === end))) {
          const u = (t - from) / (to - from)
          dots.push({ x: a.x + dx * u, y: a.y + dy * u * u * (3 - 2 * u), color })
        }
      }
      const badge = (p, text, hot = false) => labels.push({ p, text, color, hot })
      if (!graphs) {
        const point = id => project(id, y)
        const input = point('token'),
          embed = point('embed'),
          first = point('layer-1'),
          last = point('layer-40'),
          head = point('output'),
          next = point('next')
        badge(input, start || '#' + f.token)
        wire(input, embed, 0, 0.06)
        wire(embed, first, 0.06, 0.12)
        wire(first, last, 0.12, 0.88)
        wire(last, head, 0.88, 0.94)
        if (f.predicted >= 0) {
          wire(head, next, 0.94, 1)
          badge(next, output || '#' + f.predicted)
        }
        continue
      }
      const point = x => project(x, y, 0)
      const row = (x, id) => project(x, 5 * (0.5 - (id + 0.5) / VOCAB), (slot - 1.5) * 0.77)
      for (const { index: i, byId } of graphs) {
        if (!i) {
          const input = point(location(0)),
            embed = row(location(0.5), f.token)
          wire(input, embed, 0, 0.5)
          wire(embed, point(location(1)), 0.5, 1)
          badge(input, w < 600 ? start + ' #' + f.token : name + ' · ' + start + ' #' + f.token)
        } else if (i > N) {
          const head = f.predicted >= 0 ? row(location(end - 0.5), f.predicted) : point(location(end - 0.5))
          wire(point(location(end - 1)), head, end - 1, end - 0.5)
          if (f.predicted >= 0) {
            const next = point(location(end))
            wire(head, next, end - 0.5, end)
            badge(next, w < 600 ? output + ' #' + f.predicted : name + ' · ' + output + ' #' + f.predicted)
          }
        } else {
          const x = center(i),
            router = byId.get('router'),
            merge = point(x + 10.3)
          const route = i + stages[5],
            split = i + stages[6],
            join = i + stages[8]
          const { pairs, gate } = f.layers[i - 1]
          const fork = point(x + 0.33)
          wire(point(location(i)), fork, i, i + stages[4])
          wire(fork, point(router.x), i + stages[4], route)
          const shared = project(x + 6.5, y - 0.55, 0)
          wire(fork, shared, i + stages[4], split, 0.6 + gate)
          wire(shared, merge, split, join, 0.6 + gate)
          const hot = t >= route && t < join
          if (hot) description.push('L' + i + ' ' + pairs.map(p => 'E' + p.id).join(' '))
          const spacing = point(x + 1.44).x - point(x).x
          for (const [j, { id, w: weight }] of pairs.entries()) {
            const cell = project(
              router.x,
              router.h * ((Math.floor(id / 16) + 0.5) / 16 - 0.5),
              router.d * (0.5 - ((id % 16) + 0.5) / 16),
            )
            const expert = project(x + 4.4 + (j % 4) * 1.44, y + (j < 4 ? 0.35 : -0.22), 0)
            wire(cell, expert, route, split, 0.7 + weight * 3)
            wire(expert, merge, split, join, 0.7 + weight * 3)
            if (spacing >= 35) badge(expert, 'E' + id, hot)
          }
          wire(merge, point(location(i + 1)), join, i + 1)
        }
      }
    }
    this.canvas.setAttribute('aria-label', description.join(' · '))
    for (const { x, y, color } of dots) {
      c.shadowColor = color
      c.shadowBlur = 12
      c.fillStyle = color
      c.beginPath()
      c.arc(x, y, 5, 0, Math.PI * 2)
      c.fill()
      c.shadowBlur = 0
      c.fillStyle = 'white'
      c.beginPath()
      c.arc(x, y, 2.4, 0, Math.PI * 2)
      c.fill()
    }
    for (const { p, text, color, hot } of labels) {
      const width = c.measureText(text).width + 9
      const left = p.x < 0 || p.x > w ? p.x : Math.max(width / 2 + 3, Math.min(w - width / 2 - 3, p.x))
      c.fillStyle = hot ? color : '#060c18'
      c.strokeStyle = color
      c.lineWidth = 1
      c.beginPath()
      c.roundRect(left - width / 2, p.y - 9, width, 18, 5)
      c.fill()
      c.stroke()
      c.fillStyle = hot ? '#061324' : color
      c.fillText(text, left, p.y + 0.5)
    }
  }
}
