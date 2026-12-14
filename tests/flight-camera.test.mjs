import test from 'node:test'
import assert from 'node:assert/strict'
import { OrthographicCamera, Vector3 } from 'three'
import { frameFlight } from '../showcase/flight-camera.js'
import { location, end } from '../showcase/flight-graph.js'

test('flight zoom scales every projected direction uniformly down to Fit all', () => {
  for (const [w, h] of [
    [1050, 500],
    [390, 410],
    [2100, 240],
  ]) {
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 2400)
    const mid = (location(0) + location(end)) / 2
    const project = (x, y, z) => {
      const p = new Vector3(x, y, z).project(camera)
      return [(p.x * w) / 2, (p.y * h) / 2]
    }
    let reference
    for (const zoom of [2.3, 1, 0.38, 0.17, 0.08, 0]) {
      const { scale } = frameFlight(camera, w, h, mid, zoom, null, 0)
      const origin = project(mid, 0, 0)
      const axes = [
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ].flatMap(([dx, y, z]) => project(mid + dx, y, z).map((n, i) => (n - origin[i]) / scale))
      reference ??= axes
      axes.forEach((value, i) => assert.ok(Math.abs(reference[i] - value) < 1e-9))
    }
    for (const t of [0, end]) {
      frameFlight(camera, w, h, location(t), 0, null, 0)
      for (const x of [location(0), location(end)])
        for (const y of [-5, 5])
          for (const z of [-2, 2]) {
            const [px, py] = project(x, y, z)
            assert.ok(Math.abs(px) < w / 2 && Math.abs(py) < h / 2)
          }
    }
  }
})
