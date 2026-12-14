// The runner submits one row per active slot per step. Position is the
// shared clock within the team batch, independent of prompt length and
// the order in which the server serializes the slots. Lead runs afterward.
export function frameAt(frames, index, selected, position, following) {
  if (following || (selected === 4 && index !== 4)) return frames.at(-1)
  if (index === 4 && selected !== 4) return undefined
  return frames[Math.min(position, frames.length - 1)]
}

export function recordSpeed(agent, frame) {
  if (frame.predicted < 0 || [248044, 248046].includes(frame.predicted)) return false
  agent.firstOutput ??= frame.elapsed
  agent.generated++
  const seconds = frame.elapsed - agent.firstOutput
  if (seconds > 0) agent.rate = (agent.generated - 1) / seconds
  return true
}

export function paintActivity(agent, frame, history) {
  const { card, frames, length } = agent
  const rate = card.querySelector('.rate')
  const speed = frame?.rate == null ? '—' : frame.rate.toFixed(1)
  rate.textContent = speed + ' tok/s'
  rate.title = 'Average inference speed through this token, excluding prompt and stop tokens'
  if (frame === agent.shown && history === agent.history) return
  agent.shown = frame
  agent.history = history
  const answer = card.querySelector('.answer')
  const status = card.querySelector('.state')
  if (!frame) {
    answer.textContent = 'No output yet'
    status.textContent = 'Waiting'
    return
  }
  const pinned = answer.scrollHeight - answer.scrollTop - answer.clientHeight < 10
  const prompt = frame.predicted < 0
  const count = prompt ? frame.pos + 1 : frame.count
  const state = prompt ? 'Prompt' : frame.done ? 'Done' : history ? 'Replay' : 'Live'
  status.textContent = state + ' · ' + count
  status.title = prompt ? count + ' of ' + length + ' prompt tokens' : count + ' output tokens'
  if (history) {
    // Decode output as a whole in the engine, since one Unicode character
    // can span several tokens. Highlight only the newly decoded suffix.
    const previous = frames[frame.pos - 1]?.output || ''
    const mark = document.createElement('mark')
    if (prompt) {
      const prefix = frames
        .slice(Math.max(0, frame.pos - 40), frame.pos)
        .map(f => f.text)
        .join('')
      mark.textContent = frame.text
      answer.replaceChildren(prefix, mark)
    } else {
      let start = Math.min(previous.length, frame.output.length)
      while (start && !frame.output.startsWith(previous.slice(0, start))) start--
      mark.textContent = frame.output.slice(start)
      answer.replaceChildren(frame.output.slice(0, start), mark)
    }
    mark.title =
      'Input #' + frame.token + ' ' + JSON.stringify(frame.text) + (prompt ? '' : ' → #' + frame.predicted)
    answer.scrollTop = answer.scrollHeight
  } else {
    answer.textContent = frame.output || 'Reading prompt… ' + (frame.pos + 1) + ' / ' + length
    if (pinned) answer.scrollTop = frame.done ? 0 : answer.scrollHeight
  }
}
