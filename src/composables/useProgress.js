// One shared progress store for the whole site, saved in this browser (localStorage).
// To move to Firebase later, replace load() and save() only; the rest stays the same.
import { reactive, computed } from 'vue'
import {
  emptyState, parseState, solve, recordGame, checkBadges, levelInfo, streak,
} from '@/utils/progress'
import { BADGES, LESSONS, outcomeStatus, evidenceMet } from '@/content/game/registry'

const KEY = 'dsa-playground-progress-v1'

function load() {
  try {
    return parseState(localStorage.getItem(KEY))
  } catch {
    return emptyState()
  }
}

const state = reactive(load())
const toasts = reactive([])

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage blocked (private mode): progress lasts until the tab closes
  }
}

function toast(text, kind = 'xp') {
  const id = Date.now() + Math.random()
  if (toasts.length >= 3) toasts.shift() // never cover the page with a stack of messages
  toasts.push({ id, text, kind })
  setTimeout(() => {
    const i = toasts.findIndex((t) => t.id === id)
    if (i >= 0) toasts.splice(i, 1)
  }, kind === 'xp' ? 2200 : 4500)
}

function afterChange(gained, before) {
  if (gained > 0) toast(`+${gained} XP`)
  for (const id of checkBadges(state, BADGES)) {
    const b = BADGES.find((x) => x.id === id)
    toast(`Badge unlocked: ${b.name}`, 'badge')
  }
  // announce outcomes that just became Competent
  for (const l of Object.values(LESSONS)) {
    for (const o of l.outcomes) {
      if (before[o.id] !== 'Competent' && outcomeStatus(state, o) === 'Competent') {
        toast(`Competent: ${o.text.replace(/^I can /, '')}`, 'outcome')
      }
    }
  }
  save()
}

function snapshot() {
  const m = {}
  for (const l of Object.values(LESSONS)) for (const o of l.outcomes) m[o.id] = outcomeStatus(state, o)
  return m
}

export function useProgress() {
  return {
    state,
    toasts,
    badges: BADGES,
    lessons: LESSONS,
    level: computed(() => levelInfo(state.xp)),
    streak: computed(() => streak(state)),
    isSolved: (id) => !!state.solved[id],
    evidenceMet: (id) => evidenceMet(state, id),
    outcomeStatus: (o) => outcomeStatus(state, o),
    solve(id, xp) {
      const before = snapshot()
      const gained = solve(state, id, xp)
      afterChange(gained, before)
      return gained
    },
    recordGame(id, score, max, xpPerPoint) {
      const before = snapshot()
      const gained = recordGame(state, id, score, max, xpPerPoint)
      afterChange(gained, before)
      return gained
    },
    progressOf(items) {
      const done = items.filter((id) => state.solved[id] || state.games[id]).length
      return { done, total: items.length, pct: Math.round((done / items.length) * 100) }
    },
    competentCount(lessonNumber) {
      const outs = lessonNumber ? LESSONS[lessonNumber].outcomes : Object.values(LESSONS).flatMap((l) => l.outcomes)
      return { done: outs.filter((o) => outcomeStatus(state, o) === 'Competent').length, total: outs.length }
    },
    reset() {
      Object.assign(state, emptyState())
      save()
    },
  }
}
