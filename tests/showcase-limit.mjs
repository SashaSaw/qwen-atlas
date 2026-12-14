import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await p.goto('http://127.0.0.1:4174/')
  await p.waitForFunction(() => document.querySelector('#macUsage').textContent.includes('GiB'))
  assert.equal(
    await p.evaluate(() => [...document.querySelectorAll('h1 img')].filter(el => el.naturalWidth).length),
    2,
  )
  await p.selectOption('#agents', '1')
  await p.fill('#limit', '2049')
  assert.equal(await p.locator('#limit').evaluate(e => e.checkValidity()), false)
  await p.fill('#limit', '2048')
  assert.equal(await p.locator('#limit').evaluate(e => e.checkValidity()), true)
  await p.fill('#limit', '540')
  await p.fill(
    '#brief',
    'Explain how you would design a sustainable lunar research station. Write exactly 30 numbered paragraphs, each at least 35 words long.',
  )
  await p.click('#start')
  await p.waitForFunction(
    () => ['Complete', 'Stopped'].includes(document.querySelector('#status').textContent),
    null,
    { timeout: 120000 },
  )
  console.log(await p.textContent('#error'), await p.textContent('#memory'), await p.textContent('.stats'))
  assert.equal(await p.textContent('#status'), 'Complete')
  assert.ok(Number(await p.textContent('#maxOutput')) > 256)
  assert.equal(await p.textContent('#outputTotal'), await p.textContent('#maxOutput'))
} finally {
  await browser.close()
}
