import { describe as suite, it, expect } from 'vitest'
import { describe, parseNumbers, modes } from '../stats'

suite('stats helpers', () => {
  it('matches the matatu fares worked example', () => {
    const d = describe([100, 80, 120, 100, 150])
    expect(d.mean).toBe(110)
    expect(d.median).toBe(100)
    expect(d.modes).toEqual([100])
    expect(d.range).toBe(70)
    expect(d.q1).toBe(100)
    expect(d.q3).toBe(120)
    expect(d.iqr).toBe(20)
    expect(d.variance).toBe(700)
    expect(d.sd).toBeCloseTo(26.458, 3)
  })

  it('shows two classes with the same mean but different spread', () => {
    const a = describe([55, 58, 60, 60, 62, 65])
    const b = describe([20, 35, 60, 60, 85, 100])
    expect(a.mean).toBe(60)
    expect(b.mean).toBe(60)
    expect(b.sd).toBeGreaterThan(a.sd * 5)
  })

  it('parses input and handles no mode', () => {
    expect(parseNumbers('1, 2 3,x')).toEqual([1, 2, 3])
    expect(modes([1, 2, 3])).toEqual([])
  })
})
