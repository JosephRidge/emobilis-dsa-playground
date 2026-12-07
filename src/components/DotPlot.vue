<template>
  <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto select-none" role="img" :aria-label="ariaLabel">
    <!-- SD band (clamped to the plot area) -->
    <g v-if="showSd && stats && stats.n > 1">
      <rect :x="sdBand.x1" :y="TOP" :width="Math.max(0, sdBand.x2 - sdBand.x1)" :height="AXIS_Y - TOP" fill="#fecaca" opacity="0.45" />
      <text v-if="sdBand.showHi" :x="sdBand.x2" :y="TOP - 4" text-anchor="middle" class="text-[11px]" fill="#b91c1c">+1 SD</text>
      <text v-if="sdBand.showLo" :x="sdBand.x1" :y="TOP - 4" text-anchor="middle" class="text-[11px]" fill="#b91c1c">−1 SD</text>
    </g>

    <!-- Range bar -->
    <g v-if="showRange && stats">
      <line :x1="x(stats.min)" :x2="x(stats.max)" :y1="AXIS_Y + 34" :y2="AXIS_Y + 34" stroke="#111827" stroke-width="2" />
      <line :x1="x(stats.min)" :x2="x(stats.min)" :y1="AXIS_Y + 28" :y2="AXIS_Y + 40" stroke="#111827" stroke-width="2" />
      <line :x1="x(stats.max)" :x2="x(stats.max)" :y1="AXIS_Y + 28" :y2="AXIS_Y + 40" stroke="#111827" stroke-width="2" />
      <text :x="(x(stats.min) + x(stats.max)) / 2" :y="AXIS_Y + 52" text-anchor="middle" class="text-[11px]" fill="#111827">
        range = {{ fmt(stats.range) }}
      </text>
    </g>

    <!-- Box plot -->
    <g v-if="showBox && stats">
      <line :x1="x(stats.min)" :x2="x(stats.q1)" :y1="BOX_Y" :y2="BOX_Y" stroke="#374151" />
      <line :x1="x(stats.q3)" :x2="x(stats.max)" :y1="BOX_Y" :y2="BOX_Y" stroke="#374151" />
      <rect :x="x(stats.q1)" :y="BOX_Y - 12" :width="Math.max(1, x(stats.q3) - x(stats.q1))" height="24" fill="#f3f4f6" stroke="#374151" rx="3" />
      <line :x1="x(stats.median)" :x2="x(stats.median)" :y1="BOX_Y - 12" :y2="BOX_Y + 12" stroke="#2563eb" stroke-width="3" />
      <text :x="(x(stats.q1) + x(stats.q3)) / 2" :y="BOX_Y + 28" text-anchor="middle" class="text-[11px]" fill="#374151">
        IQR = {{ fmt(stats.iqr) }}
      </text>
    </g>

    <!-- Axis -->
    <line :x1="PAD" :x2="W - PAD" :y1="AXIS_Y" :y2="AXIS_Y" stroke="#9ca3af" />
    <g v-for="t in ticks" :key="t">
      <line :x1="x(t)" :x2="x(t)" :y1="AXIS_Y" :y2="AXIS_Y + 5" stroke="#9ca3af" />
      <text :x="x(t)" :y="AXIS_Y + 18" text-anchor="middle" class="text-[11px]" fill="#6b7280">{{ tickLabel(t) }}</text>
    </g>

    <!-- Dots -->
    <circle v-for="(d, i) in dots" :key="i" :cx="d.cx" :cy="d.cy" :r="R" fill="#1f2937" opacity="0.85" />

    <!-- Shape line: smoothed outline of the dots (kernel density curve) -->
    <path v-if="showCurve && curvePath" :d="curvePath" fill="none" stroke="#f97316" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9" />

    <!-- Centre markers -->
    <g v-if="showCentre && stats">
      <g v-for="m in markers" :key="m.label">
        <line :x1="x(m.value)" :x2="x(m.value)" :y1="TOP + m.offset" :y2="AXIS_Y" :stroke="m.color" stroke-width="2.5" :stroke-dasharray="m.dash" />
        <text :x="x(m.value)" :y="TOP + m.offset - 4" text-anchor="middle" class="text-[12px] font-bold" :fill="m.color">
          {{ m.label }}
        </text>
      </g>
    </g>
  </svg>
</template>

<script setup>
import { computed } from 'vue'
import { describe, fmt } from '@/utils/stats'

const props = defineProps({
  values: { type: Array, required: true },
  showCentre: { type: Boolean, default: true },
  showSd: { type: Boolean, default: false },
  showRange: { type: Boolean, default: false },
  showBox: { type: Boolean, default: false },
  showCurve: { type: Boolean, default: true },
  domain: { type: Array, default: null }, // fixed [min, max] to compare two plots fairly
  ariaLabel: { type: String, default: 'Dot plot' },
})

const W = 720
const PAD = 36
const R = 7
const TOP = 34
const DOT_AREA = 150
const AXIS_Y = TOP + DOT_AREA
const BOX_Y = computed(() => AXIS_Y + (props.showRange ? 82 : 46))
const H = computed(() => AXIS_Y + 30 + (props.showRange ? 32 : 0) + (props.showBox ? 52 : 0))

const stats = computed(() => describe(props.values))

const lo = computed(() => {
  if (props.domain) return props.domain[0]
  if (!stats.value) return 0
  const pad = (stats.value.range || 1) * 0.08
  return stats.value.min - pad
})
const hi = computed(() => {
  if (props.domain) return props.domain[1]
  if (!stats.value) return 1
  const pad = (stats.value.range || 1) * 0.08
  return stats.value.max + pad
})

function x(v) {
  return PAD + ((v - lo.value) / (hi.value - lo.value || 1)) * (W - 2 * PAD)
}

const ticks = computed(() => {
  const span = hi.value - lo.value
  const raw = span / 6
  const mag = 10 ** Math.floor(Math.log10(raw || 1))
  const step = [1, 2, 5, 10].map((k) => k * mag).find((s) => s >= raw) || mag
  const out = []
  for (let t = Math.ceil(lo.value / step) * step; t <= hi.value; t += step) out.push(+t.toFixed(10))
  return out
})

function tickLabel(t) {
  return Math.abs(t) >= 10000 ? `${t / 1000}k` : t.toLocaleString()
}

// Greedy stacking so dots never overlap.
const dots = computed(() => {
  const placed = []
  ;[...props.values]
    .sort((a, b) => a - b)
    .forEach((v) => {
      const cx = x(v)
      let level = 0
      while (placed.some((p) => p.level === level && Math.abs(p.cx - cx) < 2 * R)) level++
      placed.push({ cx, level })
    })
  return placed.map((p) => ({ cx: p.cx, cy: AXIS_Y - R - 2 - p.level * (2 * R + 1) }))
})

const sdBand = computed(() => {
  const s = stats.value
  const a = x(s.mean - s.sd)
  const b = x(s.mean + s.sd)
  const wide = b - a > 90 // hide labels when the band is too narrow to fit them
  return {
    x1: Math.max(PAD, a),
    x2: Math.min(W - PAD, b),
    showLo: wide && a >= PAD,
    showHi: wide && b <= W - PAD,
  }
})

// Gaussian kernel density, scaled so its peak touches the tallest dot stack.
const curvePath = computed(() => {
  const s = stats.value
  if (!s || s.n < 3 || s.sd === 0) return ''
  const spread = s.iqr > 0 ? Math.min(s.sd, s.iqr / 1.34) : s.sd
  const h = 1.06 * spread * s.n ** -0.2 // Silverman's rule of thumb
  const STEPS = 160
  const pts = []
  for (let i = 0; i <= STEPS; i++) {
    const v = lo.value + ((hi.value - lo.value) * i) / STEPS
    const d = props.values.reduce((a, xi) => a + Math.exp(-0.5 * ((v - xi) / h) ** 2), 0)
    pts.push([x(v), d])
  }
  const peak = Math.max(...pts.map((p) => p[1]))
  const tallest = Math.min(...dots.value.map((d) => d.cy)) - R - 4
  const scale = (AXIS_Y - tallest) / peak
  return pts.map(([px, d], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${(AXIS_Y - d * scale).toFixed(1)}`).join(' ')
})

const markers = computed(() => {
  const s = stats.value
  const out = [
    { label: 'mean', value: s.mean, color: '#dc2626', dash: '', offset: 0 },
    { label: 'median', value: s.median, color: '#2563eb', dash: '6 4', offset: 18 },
  ]
  s.modes.slice(0, 2).forEach((m, i) =>
    out.push({ label: 'mode', value: m, color: '#16a34a', dash: '2 3', offset: 36 + i * 14 }),
  )
  return out
})
</script>
