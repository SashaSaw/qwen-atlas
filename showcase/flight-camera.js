import { clamp } from '../src/model.js'
import { end, location } from './flight-graph.js'

const yaw = 0.49
const cos = Math.cos(yaw)
const sin = Math.sin(yaw)
const start = location(0)
const finish = location(end)
const span = finish - start
const slope = sin * Math.sin(Math.atan(0.125))

// One pixel scale for all axes. The viewing direction is fixed, even when
// the entire decoder fits within the orthographic frustum.
export function frameFlight(camera, w, h, x, zoom, panX, panY) {
  const base = Math.min(w / 22, Math.max(1, h - 60) / 11)
  const fit = Math.min((w * 0.91) / (span * cos), Math.max(1, h - 120) / (span * slope + 14))
  const minimum = fit / base
  const scale = Math.max(fit, base * zoom)
  const horizontal = scale * cos
  const half = w / (2 * horizontal)
  const pad = Math.min(span / 2, Math.max(6, half * 0.92))
  const focus = panX ?? clamp(x, start + pad, finish - pad)
  const verticalOffset = clamp(panY, (-h * 0.4) / scale, (h * 0.4) / scale)
  camera.left = -w / (2 * scale)
  camera.right = -camera.left
  camera.top = verticalOffset + h / (2 * scale)
  camera.bottom = verticalOffset - h / (2 * scale)
  camera.position.set(focus + 1000 * sin, 125, 1000 * cos)
  camera.lookAt(focus, 0, 0)
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  return { scale, minimum, horizontal, half, focus, panY: verticalOffset }
}
