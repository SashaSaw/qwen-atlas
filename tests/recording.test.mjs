import test from 'node:test'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { installRecording, readPass, examples, decodeHalf } from '../src/model.js'

test('portable replay accepts real traces and refuses malformed replacements', () => {
  const binary = readFileSync('data/sky.bin')
  const json = JSON.parse(readFileSync('data/sky.json'))
  const valid = { ...json, format: 'qwen-atlas-v1', values: binary.toString('base64') }
  installRecording(valid)
  assert.deepEqual(readPass('custom', 4), readPass('sky', 4, decodeHalf(binary)))
  assert.equal(examples.custom.prompt, examples.sky.prompt)
  const rejected = candidate => assert.throws(() => installRecording(candidate), /compatible/)
  rejected(null)
  rejected({ ...valid, steps: [] })
  rejected({ ...valid, count: -1 })
  rejected({ ...valid, format: 'unknown' })
  rejected({ ...valid, values: valid.values.slice(4) })
  const steps = structuredClone(valid.steps)
  steps[0].id = 'one'
  rejected({ ...valid, steps })
  const wrong = Buffer.from(binary)
  wrong.writeUInt16LE(0x7e00, 0)
  rejected({ ...valid, values: wrong.toString('base64') })
  assert.deepEqual(readPass('custom', 4), readPass('sky', 4, decodeHalf(binary)))
})
