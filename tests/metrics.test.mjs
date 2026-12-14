import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RunMetrics } from '../showcase/metrics.js'

test('one-second peak, total and longest answer span the team and lead', () => {
  const m = new RunMetrics()
  assert.equal(m.output(1, 1), 1)
  assert.equal(m.output(1, 1), 2)
  assert.equal(m.output(1.9, 2), 3)
  assert.equal(m.output(2, 2), 2)
  m.beginPhase()
  assert.equal(m.output(0.01, 1), 1)
  m.output(0.02, 2)
  m.output(3, 3)
  assert.equal(m.peak, 3)
  assert.equal(m.longest, 3)
  assert.equal(m.total, 7)
})
