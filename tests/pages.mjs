import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
import { gunzipSync } from 'node:zlib'
const url = process.argv[2] || 'http://127.0.0.1:4186/'
await mkdir('artifacts', { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  p.setDefaultTimeout(35000)
  const errors = [],
    chunks = new Set()
  p.on('pageerror', e => {
    console.error(e.message)
    errors.push(e.message)
  })
  p.on('response', r => {
    if (!r.ok()) console.log(r.status(), r.url())
    if (/vectors-\d+.bin/.test(r.url())) chunks.add(r.url())
  })
  p.on('request', r => {
    if (
      (!r.url().startsWith(url) && !r.url().startsWith('data:')) ||
      r.method() !== 'GET' ||
      /memory.json|preview.json/.test(r.url())
    )
      errors.push(r.url())
  })
  // Force playback to reach a chunk boundary on a slow connection.
  await p.route('**/vectors-17.bin', async route => {
    await new Promise(resolve => setTimeout(resolve, 3500))
    await route.continue()
  })
  await p.goto(url)
  await p.waitForFunction(() => document.querySelector('#status').textContent === 'Recorded run')
  assert.equal(await p.textContent('#rows'), '1,040')
  assert.equal(await p.textContent('#outputTotal'), '486')
  assert.equal(await p.locator('.card').count(), 5)
  assert.equal(await p.locator('.answer mark').count(), 4)
  assert.ok(chunks.size <= 2)
  await p.waitForSelector('#viewport.multi')
  await p.screenshot({ path: 'artifacts/showcase-pages.png' })
  await p.click('#flightTab')
  await p.waitForSelector('#flight.multi')
  const trace = JSON.parse(gunzipSync(await readFile('replay/trace.bin')))
  const team = trace.slice(
    0,
    trace.findIndex(e => e.phase === 'lead'),
  )
  async function checkPairs() {
    const pos = Number(await p.inputValue('#cursor'))
    const expected = team.filter(e => e.pos === pos).sort((a, b) => a.agent - b.agent)
    const labels = await p.locator('#tokenPairs code').evaluateAll(els => els.map(el => el.title))
    assert.deepEqual(
      labels,
      expected.flatMap(e => [
        'In ' + JSON.stringify(e.text) + ' #' + e.token,
        e.predicted < 0 ? '' : 'Out ' + JSON.stringify(e.prediction) + ' #' + e.predicted,
      ]),
    )
  }
  await checkPairs()
  await p.selectOption('#layer', { value: '19' })
  await p.waitForFunction(() => document.querySelector('#operation').textContent.includes('Layer 20'))
  assert.equal(
    (await p.locator('#flightLabels span:visible').allTextContents()).filter(t => /^E\d+$/.test(t)).length,
    32,
  )
  await p.screenshot({ path: 'artifacts/showcase-pages-flight.png' })
  const pos = Number(await p.inputValue('#cursor'))
  await p.click('#playFlight')
  await p.waitForFunction(() => document.querySelector('#status').textContent === 'Loading vectors')
  await p.click('#playFlight')
  await checkPairs()
  await p.click('#playFlight')
  await p.waitForFunction(
    pos =>
      Number(document.querySelector('#cursor').value) >= pos + 5 &&
      document.querySelector('#status').textContent === 'Recorded run',
    pos,
  )
  assert.equal(await p.textContent('#playFlight'), 'Pause')
  await p.click('#playFlight')
  await checkPairs()
  await p.locator('#cursor').evaluate(el => {
    el.value = 0
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForFunction(() => document.querySelector('#tokenPairs').textContent.includes('No output'))
  await checkPairs()
  await p.click('[data-view=model]')
  await p.locator('.card').last().click()
  await p.locator('#cursor').evaluate(el => {
    el.value = el.max
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForFunction(() =>
    document.querySelector('.card:last-child .answer').textContent.includes('Recommendation'),
  )
  await p.click('#replay')
  await p.waitForFunction(
    () =>
      document.querySelector('#subject').textContent === 'Engineer' &&
      Number(document.querySelector('#cursor').value) >= 5,
  )
  await p.click('#replay')
  assert.equal(await p.textContent('#error'), '')
  assert.deepEqual(errors, [])
  console.log(url, 'verified', chunks.size, 'chunks', await p.textContent('#speed'), 'peak output tok/s')
} finally {
  await browser.close()
}
