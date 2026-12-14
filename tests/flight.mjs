import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('artifacts', { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  p.setDefaultTimeout(10000)
  const errors = []
  p.on('pageerror', e => {
    console.log(e.message)
    errors.push(e.message)
  })
  p.on('console', m => {
    if (m.type() === 'error') {
      console.log(m.text())
      errors.push(m.text())
    }
  })
  await p.goto('http://127.0.0.1:4174/')
  await p.waitForSelector('#viewport[data-state=model]')
  await p.click('#flightTab')
  await p.waitForSelector('#flightLabels span')
  async function seek(t, op, name) {
    await p.locator('#progress').evaluate((el, t) => {
      el.value = t
      el.dispatchEvent(new Event('input'))
    }, t)
    await p.waitForFunction(op => document.querySelector('#operation').textContent.includes(op), op)
    if (name) await p.screenshot({ path: 'artifacts/flight-' + name + '.png' })
  }
  await seek(0.26, 'Token lookup', 'embed')
  await p.selectOption('#rate', '.25')
  await p.click('#playFlight')
  await p.waitForFunction(() => Number(document.querySelector('#progress').value) > 0.29)
  await p.click('#playFlight')
  await p.click('#nextOp')
  await p.waitForFunction(() => document.querySelector('#operation').textContent === 'Embedding vector')
  await seek(0.85, 'Embedding vector', 'vector')
  await p.waitForSelector('#packet:visible')
  await seek(20.65, 'Layer 20', 'experts')
  const ids = await p.locator('#routes .route').evaluateAll(els => els.map(el => el.firstChild.textContent))
  const labels = await p.locator('#flightLabels span:visible').allTextContents()
  console.log(ids, labels)
  for (const id of ids) assert.ok(labels.includes(id))
  await p.click('#counts')
  await p.selectOption('#expertId', ids[0].slice(1))
  await p.fill('#hiddenIdx', '511')
  await p.fill('#outputIdx', '2047')
  assert.ok(
    (await p.textContent('#weightPath')).includes('down_proj.weight[' + ids[0].slice(1) + ', 2047, 511]'),
  )
  await p.click('#counts')
  await seek(40.65, 'Layer 40')
  await seek(41.8, 'Vocabulary readout', 'output')
  await p.click('#rewind')
  await p.waitForFunction(() => document.querySelector('#operation').textContent === 'Token lookup')
  await p.selectOption('#layer', { value: '1' })
  await p.waitForFunction(() => document.querySelector('#operation').textContent.includes('Layer 02'))
  await p.click('#rewind')
  await p.selectOption('#rate', '8')
  await p.click('#playFlight')
  await p.waitForFunction(() => document.querySelector('#playFlight').textContent === 'Replay', null, {
    timeout: 120000,
  })
  assert.equal(await p.inputValue('#layer'), '39')
  await p.keyboard.press('Escape')
  await p.waitForSelector('#viewport:visible')
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
