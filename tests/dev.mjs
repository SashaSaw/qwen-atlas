import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

// Use port 0 so the test cannot conflict with a running preview.
const server = spawn(process.execPath, ['scripts/dev.mjs'], {
  env: { ...process.env, PORT: '0' },
  stdio: ['ignore', 'pipe', 'inherit'],
})
const lines = createInterface(server.stdout)
try {
  let origin
  for await (const line of lines) {
    if (line.startsWith('Preview at ')) {
      origin = new URL(line.slice(11))
      break
    }
  }
  assert.equal(origin?.hostname, '127.0.0.1')
  const index = await readFile('index.html')
  for (const path of ['/', '/index.html']) {
    const response = await fetch(new URL(path, origin))
    assert.equal(response.status, 200)
    assert.match(response.headers.get('content-type'), /text\/html/)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), index)
  }
  for (const path of ['/package.json', '/src/main.js', '/data/fox.bin', '/record']) {
    assert.equal((await fetch(new URL(path, origin))).status, 404)
  }
  console.log('Static preview matches the complete offline build.')
} finally {
  lines.close()
  if (server.exitCode === null) {
    const stopped = once(server, 'exit')
    server.kill('SIGTERM')
    await stopped
  }
}
