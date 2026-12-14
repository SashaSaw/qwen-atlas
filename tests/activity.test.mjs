import test from 'node:test'
import assert from 'node:assert/strict'
import { frameAt, recordSpeed } from '../showcase/activity.js'

test('replay follows shared batch rows, holds shorter answers and postpones lead', () => {
  const rows = ['a', 'b', 'c']
  assert.equal(frameAt(rows, 1, 0, 1, false), 'b')
  assert.equal(frameAt(rows, 1, 0, 8, false), 'c')
  assert.equal(frameAt(rows, 4, 0, 1, false), undefined)
  assert.equal(frameAt(rows, 1, 4, 0, false), 'c')
  assert.equal(frameAt(rows, 4, 4, 0, false), 'a')
  assert.equal(frameAt(rows, 1, 0, 0, true), 'c')
})

test('each agent measures only its own decoded tokens between timestamps', () => {
  const first = { generated: 0 },
    second = { generated: 0 }
  for (const predicted of [-1, 248044, 248046])
    assert.equal(recordSpeed(first, { predicted, elapsed: 1 }), false)
  recordSpeed(first, { predicted: 10, elapsed: 2 })
  assert.equal(first.rate, undefined)
  recordSpeed(second, { predicted: 11, elapsed: 3 })
  recordSpeed(first, { predicted: 12, elapsed: 2.25 })
  recordSpeed(second, { predicted: 13, elapsed: 3.125 })
  recordSpeed(first, { predicted: 248046, elapsed: 5 })
  assert.equal(first.rate, 4)
  assert.equal(second.rate, 8)
})
