// Joins every lesson's game content into one place.
// To add a lesson: create lessonN.js like the others and add it to LESSON_LIST.
import lesson1 from './lesson1'
import lesson2 from './lesson2'
import lesson3 from './lesson3'
import lesson4 from './lesson4'
import lesson5 from './lesson5'
import { streak } from '@/utils/progress'

const LESSON_LIST = [lesson1, lesson2, lesson3, lesson4, lesson5]

export const CHECKS = Object.assign({}, ...LESSON_LIST.map((l) => l.checks))
export const GAMES = Object.assign({}, ...LESSON_LIST.map((l) => l.games))

export const LESSONS = Object.fromEntries(
  LESSON_LIST.map((l) => [
    l.number,
    { ...l, items: [...Object.keys(l.checks), ...Object.keys(l.games)] },
  ]),
)

const everyOutcomeCompetent = (s) =>
  LESSON_LIST.every((l) => l.outcomes.every((o) => o.evidence.every((id) => evidenceMet(s, id))))

export const GLOBAL_BADGES = [
  { id: 'streak-3', name: 'Three-Day Streak', desc: 'Practise on three days in a row.', rule: (s) => streak(s) >= 3 },
  { id: 'streak-7', name: 'Week Warrior', desc: 'Practise on seven days in a row.', rule: (s) => streak(s) >= 7 },
  { id: 'all-competent', name: 'Basics Graduate', desc: 'Reach Competent on every learning outcome in Lessons 1 to 5.', rule: everyOutcomeCompetent },
]

// Each lesson also gets a "Lesson N Complete" badge: every outcome Competent.
const lessonCompleteBadges = LESSON_LIST.map((l) => ({
  id: `lesson${l.number}-complete`,
  name: `Lesson ${l.number} Complete`,
  desc: `Reach Competent on every learning outcome in Lesson ${l.number}.`,
  lesson: l.number,
  rule: (s) => l.outcomes.every((o) => o.evidence.every((id) => evidenceMet(s, id))),
}))

export const BADGES = [
  ...LESSON_LIST.flatMap((l) => l.badges.map((b) => ({ ...b, lesson: l.number }))),
  ...lessonCompleteBadges,
  ...GLOBAL_BADGES,
]

// A piece of evidence is met when a check was answered correctly (not revealed)
// or a game reached its pass mark.
export function evidenceMet(s, id) {
  if (GAMES[id]) return (s.games[id]?.best || 0) >= GAMES[id].pass
  return (s.solved[id]?.xp || 0) > 0
}

// CBC-style status for one learning outcome
export function outcomeStatus(s, outcome) {
  const met = outcome.evidence.filter((id) => evidenceMet(s, id)).length
  if (met === outcome.evidence.length) return 'Competent'
  if (met > 0) return 'Developing'
  return 'Not yet'
}
