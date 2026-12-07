// Small descriptive-statistics helpers used by the lesson pages.
// Variance/SD default to the SAMPLE versions (divide by n - 1) to match
// Python's statistics.stdev() and pandas .std().

export function parseNumbers(text) {
  return String(text)
    .split(/[,\s]+/)
    .map((s) => parseFloat(s))
    .filter((n) => Number.isFinite(n))
}

export function mean(xs) {
  return xs.reduce((a, b) => a + b, 0) / xs.length
}

// Linear interpolation, same as pandas .quantile() and numpy default.
export function quantile(xs, p) {
  const s = [...xs].sort((a, b) => a - b)
  const pos = (s.length - 1) * p
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return s[lo] + (s[hi] - s[lo]) * (pos - lo)
}

export function median(xs) {
  return quantile(xs, 0.5)
}

export function modes(xs) {
  const counts = new Map()
  xs.forEach((x) => counts.set(x, (counts.get(x) || 0) + 1))
  const max = Math.max(...counts.values())
  if (max === 1) return []
  return [...counts.entries()].filter(([, c]) => c === max).map(([v]) => v)
}

export function variance(xs, sample = true) {
  const m = mean(xs)
  const ss = xs.reduce((a, x) => a + (x - m) ** 2, 0)
  return ss / (sample ? xs.length - 1 : xs.length)
}

export function describe(xs) {
  if (!xs.length) return null
  const sorted = [...xs].sort((a, b) => a - b)
  const q1 = quantile(xs, 0.25)
  const q3 = quantile(xs, 0.75)
  const v = xs.length > 1 ? variance(xs) : 0
  return {
    n: xs.length,
    mean: mean(xs),
    median: median(xs),
    modes: modes(xs),
    min: sorted[0],
    max: sorted[sorted.length - 1],
    range: sorted[sorted.length - 1] - sorted[0],
    q1,
    q3,
    iqr: q3 - q1,
    variance: v,
    sd: Math.sqrt(v),
  }
}

export function fmt(x, dp = 2) {
  if (x === null || x === undefined || Number.isNaN(x)) return '–'
  return Number(x.toFixed(dp)).toLocaleString()
}
