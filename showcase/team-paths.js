import { clean } from '../src/model.js'
import { prepare } from '../src/unfold.js'

export const laneY = slot => (1.5 - slot) * 1.44
const terminal = node => node.id === 'token' || node.id === 'next'

// Divide the original luminous bundles among the agents. Keep the strands
// attached to their sheets in world space when the camera moves.
export function colourBundles(graph, lanes) {
  const endpoints = new Map()
  const cables = []
  let index = 0
  for (const wire of graph.cables) {
    if (wire.lookup) {
      for (const { slot, color } of lanes) {
        const y = laneY(slot)
        const w = {
          ...wire,
          slot,
          from: color,
          to: color,
          a: [...wire.a],
          b: [...wire.b],
          c: [...wire.c],
          d: [...wire.d],
        }
        if (terminal(w.source)) w.a[1] = w.b[1] = y
        else w.c[1] = w.d[1] = y
        cables.push(w)
      }
      continue
    }
    const { slot, color } = lanes[index++ % lanes.length]
    const w = { ...wire, slot, from: color, to: color }
    for (const [node, edge, control] of [
      [w.source, 'a', 'b'],
      [w.target, 'd', 'c'],
    ]) {
      const point = (w[edge] = [...wire[edge]])
      const handle = (w[control] = [...wire[control]])
      if (graph.mode === 'model' || terminal(node) || (node.h >= 4 && node.id !== 'router')) {
        const dy = laneY(slot) * (terminal(node) ? 1 : Math.min(1, node.h / 5)) - 0.74 * (point[1] - node.y)
        point[1] += dy
        handle[1] += dy
      }
      endpoints.set(wire[edge], { p: point, color })
    }
    cables.push(w)
  }
  graph.cables = cables
  graph.dots = graph.dots.flatMap(dot => {
    if (terminal(dot.owner) && !dot.side) {
      return lanes.map(({ slot, color }) => ({
        ...dot,
        slot,
        color,
        p: [dot.p[0], dot.p[1] + laneY(slot), dot.p[2]],
      }))
    }
    return [{ ...dot, ...endpoints.get(dot.p) }]
  })
}

export function discard(renderer, graph) {
  if (renderer.release) renderer.release(graph)
  else renderer.resources.delete(graph)
}

export function modelPaths(scene) {
  const graph = scene.model
  const original = { cables: graph.cables, dots: graph.dots }
  let key = '',
    labels = []
  return {
    set(lanes) {
      const next = lanes.map(l => l.slot).join(',')
      if (key !== next) {
        key = next
        scene.el.classList.toggle('multi', !!key)
        discard(scene.renderer, graph)
        Object.assign(graph, original)
        if (key) colourBundles(graph, lanes)
        prepare(graph)
        scene.renderer.load(graph, scene.detail)
        scene.pass = null
        scene.invalidateLayout()
        for (const label of labels) label.remove()
        labels = lanes.flatMap(({ slot, color }) =>
          ['token', 'next'].map(id => {
            const el = document.createElement('span')
            el.className = 'team-word'
            el.style.color = color
            el.node = graph.byId.get(id)
            el.slot = slot
            scene.el.append(el)
            return el
          }),
        )
      }
      lanes.forEach(({ frame }, i) => {
        labels[2 * i].textContent = clean(frame.text).slice(0, 10)
        labels[2 * i + 1].textContent = frame.predicted < 0 ? '…' : clean(frame.prediction ?? '').slice(0, 10)
      })
    },
    position() {
      for (const el of labels) {
        const { x, y, z } = el.node.pose
        const p = scene.screen(x, y + laneY(el.slot), z)
        el.style.transform = 'translate(' + p.x + 'px,' + (p.y + 10) + 'px) translateX(-50%)'
      }
    },
  }
}

// Retain the gate/up/down triplets. Each specialist owns two rows of four
// triplets, while all rows feed the same merge sheet.
export function splitExperts(graph, lanes, x) {
  const copies = new Map()
  for (const p of graph.plates) {
    if (p.expert == null || p.expert === 8) continue
    const j = p.expert
    const offset = p.x - x - (j < 4 ? 5.7 : 7.69)
    copies.set(
      p,
      lanes.map(({ slot, color }) => ({
        ...p,
        slot,
        color,
        x: x + 4.47 + (j % 4) * 1.46 + offset * 0.61,
        y: laneY(slot) + (j < 4 ? 0.4 : -0.28),
        z: 0,
        h: 0.49,
        d: 0.78,
      })),
    )
  }
  for (const key of ['plates', 'nodes']) graph[key] = graph[key].flatMap(p => copies.get(p) ?? [p])
  for (const w of graph.cables) {
    for (const [side, edge, control] of [
      ['source', 'a', 'b'],
      ['target', 'd', 'c'],
    ]) {
      const old = w[side]
      if (!copies.has(old)) continue
      const p = (w[side] = copies.get(old).find(p => p.slot === w.slot))
      for (const key of [edge, control]) {
        const v = w[key]
        v[0] += p.x - old.x
        v[1] = p.y + ((v[1] - old.y) * p.h) / old.h
        v[2] = p.z + ((v[2] - old.z) * p.d) / old.d
      }
    }
  }
}
