import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
await mkdir('artifacts', { recursive: true })
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
  const errors = []
  p.on('pageerror', err => {
    errors.push(err.message)
    console.log(err.message)
  })
  p.on('console', m => {
    if (m.type() === 'error') console.log(m.text())
  })
  await p.goto('http://127.0.0.1:4174/')
  await p.waitForSelector('#viewport[data-state=model]', { timeout: 8000 })
  assert.equal(await p.getAttribute('#network', 'data-backend'), 'webgl2')
  await p.screenshot({ path: 'artifacts/showcase-model.png' })
  await p.click('[data-view=layer]')
  await p.waitForSelector('#viewport[data-state=layer]', { timeout: 8000 })
  await p.screenshot({ path: 'artifacts/showcase-layer.png' })
  await p.keyboard.press('Escape')
  await p.waitForSelector('#viewport[data-state=model]')
  await p.setViewportSize({ width: 390, height: 840 })
  await p.screenshot({ path: 'artifacts/showcase-mobile.png', fullPage: true })
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await p.click('#flightTab')
  await p.waitForSelector('#flightCamera:visible')
  await p.screenshot({ path: 'artifacts/flight-mobile.png', fullPage: true })
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
