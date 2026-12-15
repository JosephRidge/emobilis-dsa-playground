import { describe, it, expect } from 'vitest'
import {
  emptyState, solve, recordGame, streak, levelInfo, xpFor, checkBadges, parseState,
} from '../progress'
import { CHECKS, GAMES, LESSONS, BADGES, outcomeStatus, evidenceMet } from '@/content/game/registry'
import { sorterCards } from '@/content/game/lesson1'
import { chartQuestions, CHART_TYPES, problemRounds } from '@/content/game/lesson4'
import { lineEvents, BANDS } from '@/content/game/lesson5'
import { CENSUS_ROUNDS } from '@/content/game/censusData'

describe('progress engine', () => {
  it('awards XP for a check only once', () => {
    const s = emptyState()
    expect(solve(s, 'a', 10, '2026-12-16')).toBe(10)
    expect(solve(s, 'a', 10, '2026-12-16')).toBe(0)
    expect(s.xp).toBe(10)
  })

  it('reduces XP for retries and gives none after a reveal', () => {
    expect(xpFor(10, 1, false)).toBe(10)
    expect(xpFor(10, 2, false)).toBe(5)
    expect(xpFor(15, 3, false)).toBe(8)
    expect(xpFor(10, 5, false)).toBe(3)
    expect(xpFor(10, 1, true)).toBe(0)
  })

  it('pays game XP only for beating the best score', () => {
    const s = emptyState()
    expect(recordGame(s, 'g', 8, 12, 5, '2026-12-16')).toBe(40)
    expect(recordGame(s, 'g', 6, 12, 5, '2026-12-16')).toBe(0)
    expect(recordGame(s, 'g', 12, 12, 5, '2026-12-16')).toBe(20)
    expect(s.games.g).toEqual({ best: 12, max: 12, plays: 3 })
  })

  it('counts consecutive days, allowing today to be pending', () => {
    const s = emptyState()
    s.days = ['2026-12-13', '2026-12-14', '2026-12-15']
    expect(streak(s, '2026-12-15')).toBe(3)
    expect(streak(s, '2026-12-16')).toBe(3)
    expect(streak(s, '2026-12-17')).toBe(0)
  })

  it('maps XP to levels', () => {
    expect(levelInfo(0).name).toBe('Data Rookie')
    expect(levelInfo(260).name).toBe('Data Analyst')
    expect(levelInfo(50).pct).toBe(50)
  })

  it('recovers from corrupt saved data', () => {
    expect(parseState('not json')).toEqual(emptyState())
    expect(parseState(null)).toEqual(emptyState())
  })
})

describe('content for all lessons', () => {
  it('has unique ids and valid answers for every check', () => {
    const all = Object.values(LESSONS).flatMap((l) => Object.keys(l.checks))
    expect(new Set(all).size).toBe(all.length)
    for (const [id, c] of Object.entries(CHECKS)) {
      expect(['choice', 'number']).toContain(c.type)
      if (c.type === 'choice') expect(c.options, id).toContain(c.answer)
      if (c.type === 'number') expect(typeof c.answer, id).toBe('number')
      expect(c.q && c.hint && c.explain, id).toBeTruthy()
      expect(id.startsWith('l')).toBe(true)
    }
  })

  it('every outcome points at real evidence', () => {
    for (const l of Object.values(LESSONS)) {
      expect(l.outcomes.length).toBeGreaterThan(2)
      expect(l.core.length && l.values.length).toBeTruthy()
      for (const o of l.outcomes) {
        expect(o.evidence.length, o.id).toBeGreaterThan(0)
        for (const e of o.evidence) expect(CHECKS[e] || GAMES[e], `${o.id} -> ${e}`).toBeTruthy()
      }
    }
  })

  it('every check and game is evidence for some outcome', () => {
    const used = new Set(Object.values(LESSONS).flatMap((l) => l.outcomes.flatMap((o) => o.evidence)))
    for (const id of [...Object.keys(CHECKS), ...Object.keys(GAMES)]) expect(used.has(id), id).toBe(true)
  })

  it('badge ids are unique', () => {
    const ids = BADGES.map((b) => b.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('game data is consistent', () => {
    expect(sorterCards.length).toBe(GAMES['l1-game-sorter'].max)
    chartQuestions.forEach((q) => expect(CHART_TYPES).toContain(q.a))
    problemRounds.forEach((r) => expect(r.options).toContain(r.answer))
    const bands = BANDS.map((b) => b.id)
    lineEvents.forEach((e) => expect(bands).toContain(e.band))
    const outliers = CENSUS_ROUNDS.flatMap((r) => r.points.filter((p) => p.outlier))
    expect(outliers.length).toBe(GAMES['l3-game-hunter'].max)
    CENSUS_ROUNDS.forEach((r) => expect(r.points.length).toBe(47))
  })
})

describe('competency status (CBC)', () => {
  const outcome = LESSONS[1].outcomes.find((o) => o.id === 'l1-o2')

  it('moves from Not yet to Developing to Competent', () => {
    const s = emptyState()
    expect(outcomeStatus(s, outcome)).toBe('Not yet')
    solve(s, outcome.evidence[0], 10, '2026-12-16')
    expect(outcomeStatus(s, outcome)).toBe('Developing')
    outcome.evidence.forEach((id) => solve(s, id, 10, '2026-12-16'))
    expect(outcomeStatus(s, outcome)).toBe('Competent')
  })

  it('does not count revealed answers or games below the pass mark', () => {
    const s = emptyState()
    solve(s, 'l1-py-venv', 0, '2026-12-16')
    expect(evidenceMet(s, 'l1-py-venv')).toBe(false)
    recordGame(s, 'l1-game-sorter', 9, 12, 5, '2026-12-16')
    expect(evidenceMet(s, 'l1-game-sorter')).toBe(false)
    recordGame(s, 'l1-game-sorter', 10, 12, 5, '2026-12-16')
    expect(evidenceMet(s, 'l1-game-sorter')).toBe(true)
  })

  it('awards the lesson badge only when every outcome is Competent', () => {
    const s = emptyState()
    Object.keys(LESSONS[1].checks).forEach((id) => solve(s, id, 10, '2026-12-16'))
    expect(checkBadges(s, BADGES, '2026-12-16')).not.toContain('lesson1-complete')
    recordGame(s, 'l1-game-sorter', 12, 12, 5, '2026-12-16')
    const earned = checkBadges(s, BADGES, '2026-12-16')
    expect(earned).toContain('lesson1-complete')
    expect(earned).toContain('data-sorter')
  })
})
