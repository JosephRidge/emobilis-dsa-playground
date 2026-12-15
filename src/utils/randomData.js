// Random datasets with a guaranteed shape, for the Lesson 2 games.
import { mean } from './stats'

export function skewness(xs) {
  const n = xs.length
  const m = mean(xs)
  const sd = Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / n)
  if (sd === 0) return 0
  return xs.reduce((a, x) => a + ((x - m) / sd) ** 3, 0) / n
}

const rnd = (rand) => rand()

function draw(shape, n, rand) {
  const out = []
  for (let i = 0; i < n; i++) {
    if (shape === 'symmetric') {
      const u = rnd(rand) + rnd(rand) + rnd(rand) + rnd(rand) - 2 // roughly bell-shaped, -2..2
      out.push(Math.round(50 + u * 18))
    } else {
      const e = -Math.log(1 - rnd(rand) * 0.995) // exponential
      const v = Math.round(20 + e * 16)
      out.push(shape === 'right' ? v : 120 - v)
    }
  }
  return out
}

// shape: 'left' | 'symmetric' | 'right'. Retries until the sample clearly has that shape.
export function shapedSample(shape, n = 40, rand = Math.random) {
  for (let tries = 0; tries < 200; tries++) {
    const xs = draw(shape, n, rand)
    const sk = skewness(xs)
    if (shape === 'symmetric' && Math.abs(sk) < 0.25) return xs
    if (shape === 'right' && sk > 0.9) return xs
    if (shape === 'left' && sk < -0.9) return xs
  }
  return draw(shape, n, rand)
}

export function pick(list, rand = Math.random) {
  return list[Math.floor(rand() * list.length)]
}
