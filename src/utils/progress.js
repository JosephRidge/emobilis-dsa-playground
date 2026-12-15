// Pure game logic: no Vue, no browser. Easy to test, and easy to move to a server later.
//
// State shape (saved as JSON):
// {
//   version: 1,
//   xp: 0,
//   solved: { "<checkId>": { xp: 10, at: "2026-12-16" } },
//   games:  { "<gameId>": { best: 9, max: 12, plays: 2 } },
//   badges: { "<badgeId>": "2026-12-16" },
//   days:   ["2026-12-15", "2026-12-16"]      // days with at least one correct answer
// }

export const LEVELS = [
  { min: 0, name: 'Data Rookie' },
  { min: 100, name: 'Data Explorer' },
  { min: 250, name: 'Data Analyst' },
  { min: 500, name: 'Data Scientist' },
  { min: 1000, name: 'Senior Data Scientist' },
]

export function emptyState() {
  return { version: 1, xp: 0, solved: {}, games: {}, badges: {}, days: [] }
}

export function today(d = new Date()) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

export function levelInfo(xp) {
  let i = 0
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1].min) i++
  const current = LEVELS[i]
  const next = LEVELS[i + 1] || null
  const pct = next ? Math.round(((xp - current.min) / (next.min - current.min)) * 100) : 100
  return { level: i + 1, name: current.name, next, pct, toNext: next ? next.min - xp : 0 }
}

function markDay(state, day) {
  if (!state.days.includes(day)) state.days.push(day)
}

// XP for a check: full on the first try, half on the second or third, nothing once the answer was revealed.
export function xpFor(base, attempts, revealed) {
  if (revealed) return 0
  if (attempts <= 1) return base
  if (attempts <= 3) return Math.round(base / 2)
  return Math.round(base / 4)
}

// Award a check once. Returns the XP gained (0 if it was already solved).
export function solve(state, id, xp, day = today()) {
  if (state.solved[id]) return 0
  state.solved[id] = { xp, at: day }
  state.xp += xp
  if (xp > 0) markDay(state, day)
  return xp
}

// Record a game round. XP is paid only on improvement over the previous best.
export function recordGame(state, id, score, max, xpPerPoint, day = today()) {
  const prev = state.games[id] || { best: 0, max, plays: 0 }
  const gained = Math.max(0, score - prev.best) * xpPerPoint
  state.games[id] = { best: Math.max(prev.best, score), max, plays: prev.plays + 1 }
  state.xp += gained
  if (score > 0) markDay(state, day)
  return gained
}

export function streak(state, day = today()) {
  const set = new Set(state.days)
  const d = new Date(day + 'T12:00:00')
  if (!set.has(today(d))) d.setDate(d.getDate() - 1) // a streak survives until the end of today
  let n = 0
  while (set.has(today(d))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

// Check every badge rule; returns the ids newly earned.
export function checkBadges(state, badges, day = today()) {
  const earned = []
  for (const b of badges) {
    if (!state.badges[b.id] && b.rule(state)) {
      state.badges[b.id] = day
      earned.push(b.id)
    }
  }
  return earned
}

export function parseState(raw) {
  try {
    const s = JSON.parse(raw)
    if (!s || s.version !== 1) return emptyState()
    return { ...emptyState(), ...s }
  } catch {
    return emptyState()
  }
}
