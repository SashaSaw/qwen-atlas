import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright'
import { readFile } from 'node:fs/promises'

const args = ['scripts/live.py', '--port', '0']
if (process.env.QWEN_MODEL) args.push('--model', process.env.QWEN_MODEL)
const child = spawn('.venv/bin/python', args, { stdio: ['ignore', 'pipe', 'inherit'] })
const lines = createInterface(child.stdout)
let browser
try {
  const started = await Promise.race([
    once(lines, 'line').then(([s]) => s),
    once(child, 'exit').then(() => {
      throw new Error('The optional recorder failed to start')
    }),
  ])
  const url = new URL(started.match(/http:\/\/127\.0\.0\.1:\d+/)[0])
  const errors = []
  const origin = url.origin
  browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader'] })
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  page.on('pageerror', e => errors.push(e.message))
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('request', r => {
    if (r.url().startsWith('http') && new URL(r.url()).origin !== origin) errors.push(r.url())
  })
  page.setDefaultTimeout(10000)
  const menu = async () => {
    await page.click('[data-popup=examples]')
    await page.click('[data-val=local-record]')
  }
  await page.goto(url.href)
  await menu()
  assert.ok(await page.isVisible('#capture'))
  await page.fill('#prefix', 'The capital of Japan is')
  await page.selectOption('#length', '2')
  await page.click('#capture button')
  await page.waitForFunction(
    () => !document.querySelector('#modal').open || document.querySelector('#record-status.failure'),
    null,
    { timeout: 90000 },
  )
  if (await page.isVisible('#record-status.failure'))
    throw new Error(await page.innerText('#record-status.failure'))
  await page.click('#player .play')
  await page.keyboard.press('End')
  const completion = await page.innerText('#announce')
  console.log('Recorded locally:', completion)
  assert.ok(completion.startsWith('The capital of Japan is') && completion.length > 23)
  await menu()
  const [file] = await Promise.all([page.waitForEvent('download'), page.click('#export-record')])
  const copy = await readFile(await file.path())
  assert.equal(JSON.parse(copy.toString()).format, 'qwen-atlas-v1')
  await page.goto(pathToFileURL('index.html').href)
  await menu()
  assert.ok(!(await page.isVisible('#capture')))
  await page.setInputFiles('#record-file', {
    name: file.suggestedFilename(),
    mimeType: 'application/json',
    buffer: copy,
  })
  await page.waitForSelector('#modal', { state: 'hidden' })
  await page.keyboard.press('End')
  assert.equal(await page.innerText('#announce'), completion)
  console.log('Offline replay matched after export and import.')
  await menu()
  await page.setInputFiles('#record-file', {
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"steps":[]}'),
  })
  await page.waitForSelector('#record-status.failure')
  assert.match(await page.innerText('#record-status'), /compatible/)
  assert.deepEqual(errors, [])
} finally {
  if (browser) await browser.close()
  lines.close()
  if (child.exitCode === null) {
    const stopped = once(child, 'exit')
    child.kill('SIGTERM')
    await stopped
  }
}
