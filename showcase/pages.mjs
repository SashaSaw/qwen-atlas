// Rebuild the static UI without recapturing or rewriting the recorded run.
import './bundle.mjs'
import { readFile, writeFile, copyFile } from 'node:fs/promises'
const html = (await readFile('showcase/index.html', 'utf8'))
  .replace('content="SESSION_KEY"', 'content=""')
  .replace('Live routing', 'Europa team replay')
  .replaceAll('href="/', 'href="./')
  .replaceAll('src="/', 'src="./')
  .replace('Download tensor manifest', 'Download run details')
  .replace('Connecting', 'Loading recording')
  .replace('<form>', '<form hidden>')
  .replace('<div id="memory">', '<div id="memory" hidden>')
await writeFile('replay/index.html', html)
for (const file of ['live.js', 'style.css']) await copyFile('.cache/showcase/' + file, 'replay/' + file)
for (const file of ['qwen.png', 'inferd.svg']) await copyFile('showcase/' + file, 'replay/' + file)
