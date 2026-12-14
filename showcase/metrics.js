// Use server timestamps, independent of browser rendering or replay speed.
// The lead has a fresh phase clock. Keep totals and peak across phases.
export class RunMetrics {
  total = 0
  peak = 0
  longest = 0
  window = []

  beginPhase() {
    this.window = []
  }

  output(elapsed, agentCount) {
    this.total++
    this.longest = Math.max(this.longest, agentCount)
    this.window.push(elapsed)
    while (this.window[0] <= elapsed - 1) this.window.shift()
    this.peak = Math.max(this.peak, this.window.length)
    return this.window.length
  }
}

export function monitorMemory(key) {
  const panel = document.getElementById('memory')
  const gib = bytes => (bytes / 2 ** 30).toFixed(1)
  async function sample() {
    try {
      const response = await fetch('/memory.json', { headers: { 'X-Atlas-Session': key } })
      const data = response.ok && (await response.json())
      if (!data) throw Error('Unavailable')
      const { used, total, footprint, metal } = data
      document.getElementById('macUsage').textContent =
        gib(used) + ' / ' + Math.round(total / 2 ** 30) + ' GiB'
      document.getElementById('engineUsage').textContent = gib(footprint) + ' GiB'
      panel.title =
        'Estimated Mac usage includes wired, non-purgeable anonymous and compressed memory. inferd shows the runner’s physical footprint. Metal allocations overlap these readings (' +
        gib(metal) +
        ' GiB).'
      panel.style.setProperty('--used', Math.min(100, (100 * used) / total) + '%')
    } catch {
      document.getElementById('macUsage').textContent = '—'
      document.getElementById('engineUsage').textContent = '—'
      panel.title = 'Memory readings unavailable'
      panel.style.setProperty('--used', '0%')
    }
    setTimeout(sample, document.hidden ? 5000 : 1000)
  }
  sample()
}
