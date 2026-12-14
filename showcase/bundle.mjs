import { build } from 'esbuild'
await build({
  entryPoints: ['showcase/live.js', 'showcase/style.css'],
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  loader: { '.woff2': 'dataurl' },
  outdir: '.cache/showcase',
})
