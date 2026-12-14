import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, readFile } from 'node:fs/promises'
await mkdir('artifacts', { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  await p.goto('http://127.0.0.1:4174/')
  await p.fill('#limit', '128')
  await p.click('#start')
  await p.waitForSelector('.route')
  await p.waitForFunction(() => document.querySelector('#rows').textContent * 1 > 220)
  await p.screenshot({ path: 'artifacts/showcase-live.png' })
  await p.click('#follow')
  await p.click('#prev')
  await p.click('#mode')
  await p.selectOption('#layer', '39')
  await p.waitForFunction(
    () =>
      document.querySelector('#status').textContent === 'Complete' ||
      document.querySelector('#error').textContent,
    null,
    { timeout: 120000 },
  )
  assert.equal(await p.textContent('#error'), '')
  assert.equal(await p.locator('.card').count(), 5)
  assert.equal(await p.locator('.route').count(), 8)
  assert.equal(await p.textContent('#follow'), 'Latest')
  await p.locator('.card').nth(2).click()
  await p.click('#mode')
  await p.waitForFunction(() => document.querySelector('#subject').textContent.startsWith('Designer'))
  assert.equal(await p.locator('.strip i').count(), 40)
  await p.click('#replay')
  await p.waitForFunction(() => Number(document.querySelector('#cursor').value) >= 2)
  await p.click('#replay')
  assert.equal(await p.locator('.card .rate').count(), 5)
  await p.click('#follow')
  await p.waitForFunction(() =>
    document.querySelector('.card:last-child .state').textContent.startsWith('Done'),
  )
  const rates = await p.locator('.rate').allTextContents()
  assert.ok(rates.every(rate => parseFloat(rate) > 0))
  await p.locator('#cursor').evaluate(el => {
    el.value = 65
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForFunction(
    () =>
      document.querySelectorAll('.answer mark').length === 4 &&
      document.querySelector('.state').textContent.startsWith('Replay'),
  )
  await p.screenshot({ path: 'artifacts/agent-replay.png' })
  await p.click('#flightTab')
  const paths = p.locator('#flight.multi #flightScene')
  await paths.waitFor()
  const inputs = await paths.getAttribute('aria-label')
  await p.screenshot({ path: 'artifacts/showcase-team-input.png' })
  await p.locator('#progress').evaluate(el => {
    el.value = 0.85
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForSelector('.agent-packet:visible')
  assert.equal(await p.locator('#packet:visible, .agent-packet:visible').count(), 4)
  await p.screenshot({ path: 'artifacts/showcase-team-vectors.png' })
  await p.locator('#progress').evaluate(el => {
    el.value = 20.65
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForFunction(() => document.querySelector('#operation').textContent.includes('Layer 20'))
  const routes = await paths.getAttribute('aria-label')
  const labels = (await p.locator('#flightLabels span:visible').allTextContents()).filter(text =>
    /^E[0-9]+$/.test(text),
  )
  assert.equal(labels.length, 32)
  await p.screenshot({ path: 'artifacts/showcase-team-routes.png' })
  await p.click('#teamPaths')
  await paths.waitFor({ state: 'hidden' })
  await p.click('#teamPaths')
  await paths.waitFor()
  await p.locator('#flightScene').hover()
  await p.mouse.wheel(0, 950)
  await p.waitForFunction(() => {
    const [first, last] = document.querySelector('#flightScene').dataset.range.split('-').map(Number)
    return last - first >= 6 && last - first < 40
  })
  await p.screenshot({ path: 'artifacts/showcase-flight-mid.png' })
  assert.equal(await p.getAttribute('#trackToken', 'aria-pressed'), 'true')
  const trackingRange = await p.getAttribute('#flightScene', 'data-range')
  await p.click('#freePan')
  await p.waitForSelector('#flightScene[data-range="0-41"]')
  await p.screenshot({ path: 'artifacts/showcase-flight-wide.png' })
  const area = await p.locator('#flightScene').boundingBox()
  const x = area.x + area.width / 2,
    y = area.y + area.height / 2
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x + 180, y + 60, { steps: 3 })
  await p.mouse.up()
  await p.waitForFunction(() => document.querySelector('#flightScene').dataset.range !== '0-41')
  assert.equal(await p.inputValue('#progress'), '20.65')
  const fixedRange = await p.getAttribute('#flightScene', 'data-range')
  await p.click('#trackToken')
  await p.waitForSelector('#flightScene[data-range="' + trackingRange + '"]')
  await p.click('#freePan')
  await p.waitForSelector('#flightScene[data-range="' + fixedRange + '"]')
  await p.click('#rewind')
  await p.waitForFunction(() => document.querySelector('#operation').textContent === 'Token lookup')
  assert.equal(await p.getAttribute('#flightScene', 'data-range'), fixedRange)
  await p.click('#trackToken')
  await p.waitForFunction(() => document.querySelector('#flightScene').dataset.range.startsWith('0-'))
  await p.mouse.move(x, y)
  await p.mouse.down()
  await p.mouse.move(x - 110, y)
  await p.mouse.up()
  assert.equal(await p.getAttribute('#freePan', 'aria-pressed'), 'true')
  await p.click('#fitFlight')
  await p.selectOption('#rate', '105')
  await p.click('#playFlight')
  const elapsed = await p.evaluate(async () => {
    const start = performance.now()
    while (Number(document.querySelector('#cursor').value) < 68 && performance.now() - start < 7000)
      await new Promise(requestAnimationFrame)
    return performance.now() - start
  })
  console.log('Three token flights (ms)', elapsed)
  assert.ok(elapsed > 2300 && elapsed < 5000)
  await p.click('#playFlight')
  assert.equal(await p.textContent('#playFlight'), 'Play')
  await p.click('#home')
  assert.equal(await p.getAttribute('#trackToken', 'aria-pressed'), 'true')
  await p.locator('#cursor').evaluate(el => {
    el.value = 65
    el.dispatchEvent(new Event('input'))
  })
  await p.click('[data-view=model]')
  const outputs = await p.locator('.answer').allTextContents()
  const replayRates = await p.locator('.rate').allTextContents()
  assert.equal(replayRates[4], '— tok/s')
  const highlighted = await p.locator('.answer mark').allTextContents()
  assert.equal(outputs[4], 'No output yet')
  await p.locator('.card').nth(4).click()
  await p.locator('#cursor').evaluate(el => {
    el.value = Number(el.max) - 4
    el.dispatchEvent(new Event('input'))
  })
  await p.waitForFunction(() =>
    document.querySelector('.card:last-child .state').textContent.startsWith('Replay'),
  )
  const leadText = await p.locator('.card:last-child .answer').textContent()
  await p.click('#follow')
  const download = p.waitForEvent('download')
  await p.click('#save')
  const trace = (await readFile(await (await download).path(), 'utf8'))
    .trim()
    .split('\n')
    .map(line => JSON.parse(line))
  assert.equal(trace[0].phase, 'team')
  assert.equal(trace.at(-1).complete, true)
  const lead = trace.find(e => e.phase === 'lead')
  for (const role of ['Engineer', 'Scientist', 'Designer', 'Strategist'])
    assert.ok(lead.prompts[0].includes(role + ':'))
  const team = trace.slice(0, trace.indexOf(lead))
  for (let i = 0; i < 4; i++) {
    const rows = team.filter(e => e.routes && e.agent === i)
    const name = ['Engineer', 'Scientist', 'Designer', 'Strategist'][i]
    assert.ok(inputs.includes(name + ' #' + rows[65].token))
    const data = Buffer.from(rows[65].routes, 'base64')
    const ids = Array.from({ length: 8 }, (_, j) => j)
      .sort((a, b) => data.readFloatLE(19 * 68 + 32 + 4 * b) - data.readFloatLE(19 * 68 + 32 + 4 * a))
      .map(j => 'E' + data.readUInt32LE(19 * 68 + 4 * j))
    assert.deepEqual(
      ids,
      labels.filter((_, j) => j % 4 === i),
    )
    assert.ok(routes.includes(name + ' #' + rows[65].token + ' · L20 ' + ids.join(' ')))
    assert.equal(outputs[i], rows[65].output)
    const partial = rows.slice(0, 66).filter(e => e.predicted >= 0)
    assert.equal(
      replayRates[i],
      ((partial.length - 1) / (partial.at(-1).elapsed - partial[0].elapsed)).toFixed(1) + ' tok/s',
    )
    assert.equal(highlighted[i], rows[65].output.slice(rows[64].output.length))
  }
  const synthesis = trace.slice(trace.indexOf(lead)).filter(e => e.routes)
  assert.equal(leadText, synthesis.at(-5).output)
  for (let i = 0; i < 5; i++) {
    const decoded = (i === 4 ? synthesis : team.filter(e => e.agent === i)).filter(
      e => e.predicted >= 0 && ![248044, 248046].includes(e.predicted),
    )
    const speed = (decoded.length - 1) / (decoded.at(-1).elapsed - decoded[0].elapsed)
    assert.equal(rates[i], speed.toFixed(1) + ' tok/s')
  }
  const outputsOnly = trace.filter(e => e.predicted >= 0 && ![248044, 248046].includes(e.predicted))
  assert.equal(await p.textContent('#outputTotal'), outputsOnly.length.toLocaleString('en-US'))
  const counts = [],
    ratesPerSecond = []
  for (const phase of [team, synthesis]) {
    const generated = phase.filter(e => outputsOnly.includes(e))
    for (const id of new Set(generated.map(e => e.agent)))
      counts.push(generated.filter(e => e.agent === id).length)
    for (const row of generated)
      ratesPerSecond.push(
        generated.filter(e => e.elapsed <= row.elapsed && e.elapsed > row.elapsed - 1).length,
      )
  }
  assert.equal(await p.textContent('#maxOutput'), String(Math.max(...counts)))
  assert.equal(await p.textContent('#speed'), String(Math.max(...ratesPerSecond)))
  assert.equal(await p.textContent('#speedLabel'), 'Peak output tok/s')
  console.log(await p.textContent('#memory'))
  const frames = trace.filter(e => e.routes)
  assert.equal(frames.filter(e => e.done).length, 5)
  for (const frame of frames) {
    const data = Buffer.from(frame.routes, 'base64')
    assert.equal(data.length, 40 * 68)
    for (let l = 0; l < 40; l++) {
      const ids = new Set()
      let sum = 0
      for (let j = 0; j < 8; j++) {
        const id = data.readUInt32LE(68 * l + 4 * j)
        assert.ok(id < 256)
        ids.add(id)
        sum += data.readFloatLE(68 * l + 32 + 4 * j)
      }
      assert.equal(ids.size, 8)
      assert.ok(Math.abs(sum - 1) < 0.001)
    }
  }
  assert.equal(new Set(frames.slice(0, 4).map(f => f.routes)).size, 1)
  const bottom = await p.locator('.card').last().boundingBox()
  assert.ok(bottom.y + bottom.height < 930)
  await p.screenshot({ path: 'artifacts/showcase.png', fullPage: true })
  console.log(await p.textContent('.stats'), await p.textContent('#counts'))
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
