import { chromium } from 'playwright'
import { mkdir, readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'
await mkdir('artifacts', { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  p.on('pageerror', e => {
    errors.push(e.message)
    console.error(e.message)
  })
  await p.goto('http://127.0.0.1:4174/#flight')
  await p.waitForSelector('#flightLabels span')
  await p.selectOption('#layer', { value: '19' })
  await p.selectOption('#rate', '105')
  await p.click('#start')
  await p.waitForSelector('#liveFlight[aria-pressed=true]')
  await p.waitForFunction(
    () =>
      document.querySelectorAll('#tokenPairs code[title^="Out"]').length === 4 &&
      document.querySelector('#operation').textContent.includes('Layer 20'),
  )
  await p.click('#liveFlight')
  await p.waitForSelector('#liveFlight[aria-pressed=false]')
  const step = Number(await p.inputValue('#cursor'))
  const labels = await p.locator('#tokenPairs code').evaluateAll(els => els.map(el => el.title))
  const routes = await p.locator('#flightLabels span:visible').allTextContents()
  await p.waitForFunction(step => Number(document.querySelector('#cursor').max) > step + 4, step)
  assert.equal(Number(await p.inputValue('#cursor')), step)
  await p.click('#liveFlight')
  await p.waitForFunction(step => Number(document.querySelector('#cursor').value) > step + 4, step)
  await p.screenshot({ path: 'artifacts/showcase-live-flight.png' })
  await p.click('#playFlight')
  await p.waitForSelector('#liveFlight[aria-pressed=false]')
  await p.waitForFunction(
    () =>
      document.querySelector('#playFlight').textContent === 'Pause' &&
      Number(document.querySelector('#progress').value) > 0,
  )
  await p.click('#liveFlight')
  await p.waitForSelector('#liveFlight[aria-pressed=true]')
  await p.waitForFunction(() => document.querySelector('#subject').textContent === 'Lead')
  await p.waitForFunction(
    () => document.querySelector('#status').textContent === 'Complete',
    {},
    { timeout: 120000 },
  )
  const download = p.waitForEvent('download')
  await p.click('#save')
  const trace = (await readFile(await (await download).path(), 'utf8')).trim().split('\n').map(JSON.parse)
  const batch = trace
    .slice(
      0,
      trace.findIndex(e => e.phase === 'lead'),
    )
    .filter(e => e.pos === step)
  assert.equal(batch.length, 4)
  for (const frame of batch) {
    assert.equal(labels[frame.agent * 2], 'In ' + JSON.stringify(frame.text) + ' #' + frame.token)
    assert.equal(
      labels[frame.agent * 2 + 1],
      'Out ' + JSON.stringify(frame.prediction) + ' #' + frame.predicted,
    )
    const data = Buffer.from(frame.routes, 'base64')
    for (let i = 0; i < 8; i++) assert.ok(routes.includes('E' + data.readUInt32LE(19 * 68 + i * 4)))
  }
  await p.check('#fromFirst')
  await p.uncheck('#lead')
  await p.fill('#limit', '32')
  await p.click('#start')
  const first = Math.min(...trace[0].lengths) - 1
  await p.waitForFunction(
    first =>
      document.querySelector('#playFlight').textContent === 'Pause' &&
      Number(document.querySelector('#cursor').value) === first,
    first,
  )
  assert.equal(await p.locator('#tokenPairs strong').count(), 4)
  assert.ok((await p.textContent('#tokenPairs')).includes('First output'))
  await p.waitForFunction(first => Number(document.querySelector('#cursor').value) === first + 1, first)
  assert.equal(await p.textContent('#playFlight'), 'Pause')
  await p.waitForFunction(() => document.querySelector('#status').textContent === 'Complete')
  assert.equal(await p.textContent('#playFlight'), 'Pause')
  await p.click('#playFlight')
  assert.deepEqual(errors, [])
  console.log('Live step', step, 'verified four inputs, outputs and 32 routes, freeze, play, resume and Lead')
} finally {
  await browser.close()
}
