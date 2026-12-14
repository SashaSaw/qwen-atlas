// Static Pages replay. Fetch only the exact BF16 chunks needed for the
// current step. Keep neighbouring chunks for scrubbing and continuous play.
async function unpack(file) {
  const response = await fetch(file)
  if (!response.ok) throw Error('Recording unavailable. Reload the page to retry.')
  return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
}

export async function openRecording(manifest) {
  const events = JSON.parse(new TextDecoder().decode(await unpack('trace.bin')))
  if (!events.at(-1)?.complete) throw Error('Incomplete recording')
  const chunks = new Map()
  const width = 42 * 2048
  const { chunkSize, rows } = manifest
  function load(index) {
    if (chunks.has(index)) return chunks.get(index)
    const request = unpack('vectors-' + index + '.bin')
      .then(buffer => {
        const bytes = new Uint8Array(buffer)
        const n = Math.min(chunkSize, rows - index * chunkSize) * width
        if (bytes.length !== 2 * n) throw Error('Incomplete vector data')
        const values = new Uint16Array(n)
        for (let i = 0; i < n; i++) values[i] = bytes[i] | (bytes[i + n] << 8)
        request.values = values
        return values
      })
      .catch(err => {
        chunks.delete(index)
        throw err
      })
    chunks.set(index, request)
    if (chunks.size > 6) chunks.delete(chunks.keys().next().value)
    return request
  }
  return {
    events,
    cached(frames) {
      const slices = frames.map(f => {
        const values = chunks.get(Math.floor(f.row / chunkSize))?.values
        const start = (f.row % chunkSize) * width
        return values?.subarray(start, start + width)
      })
      return slices.every(Boolean) ? slices : null
    },
    async vectors(frames) {
      return Promise.all(
        frames.map(async f => {
          const values = await load(Math.floor(f.row / chunkSize))
          const start = (f.row % chunkSize) * width
          return values.subarray(start, start + width)
        }),
      )
    },
    prefetch(frame) {
      const next = Math.floor(frame.row / chunkSize) + 1
      if (next * chunkSize < rows) load(next).catch(() => {})
    },
  }
}
