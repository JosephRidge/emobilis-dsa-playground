<!-- Mini-game on real census data: work out the IQR fences, then tap the counties you think are outliers. -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Outlier Hunter</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ MAX }}</p>
    </div>

    <template v-if="!finished">
      <p class="text-sm text-gray-600 mb-1">
        Round {{ index + 1 }} of {{ rounds.length }} · <strong>{{ r.title }}</strong> ({{ r.unit }}), 47 counties.
      </p>
      <p class="text-sm text-gray-600 mb-3">
        Q1 = {{ show(r.q1) }}, Q3 = {{ show(r.q3) }}. Work out the fences with Q1 - 1.5 x IQR and
        Q3 + 1.5 x IQR, then tap every county outside them. A point for each right pick, minus one
        for each wrong pick.
      </p>

      <svg :viewBox="`0 0 ${W} ${H}`" class="w-full h-auto select-none" role="img" :aria-label="`Dot plot of ${r.title} by county`">
        <line :x1="PAD" :x2="W - PAD" :y1="AXIS" :y2="AXIS" stroke="#9ca3af" />
        <g v-for="t in ticks" :key="t">
          <line :x1="x(t)" :x2="x(t)" :y1="AXIS" :y2="AXIS + 5" stroke="#9ca3af" />
          <text :x="x(t)" :y="AXIS + 18" text-anchor="middle" font-size="11" fill="#6b7280">{{ show(t) }}</text>
        </g>
        <g v-if="checked">
          <template v-for="f in fences" :key="f.label">
            <line :x1="x(f.v)" :x2="x(f.v)" :y1="20" :y2="AXIS" stroke="#6b7280" stroke-dasharray="5 4" />
            <text :x="x(f.v)" y="14" text-anchor="middle" font-size="11" fill="#6b7280">{{ f.label }} {{ show(f.v) }}</text>
          </template>
        </g>
        <circle
          v-for="d in dots"
          :key="d.county"
          :cx="d.cx"
          :cy="d.cy"
          r="8"
          :fill="fill(d)"
          :stroke="selected.has(d.county) ? '#dc2626' : 'white'"
          stroke-width="2"
          class="cursor-pointer"
          @click="toggle(d)"
          @mouseenter="hover = d"
          @mouseleave="hover = null"
        >
          <title>{{ d.county }}: {{ show(d.value) }}</title>
        </circle>
        <text v-if="hover || lastTapped" :x="Math.min(W - 140, Math.max(10, (hover || lastTapped).cx - 60))" :y="AXIS + 38" font-size="13" font-weight="700" fill="#111827">
          {{ (hover || lastTapped).county }}: {{ show((hover || lastTapped).value) }}
        </text>
      </svg>

      <p class="text-sm text-gray-700 mt-2">
        Your picks:
        <span v-if="!selected.size" class="text-gray-400">none yet</span>
        <span v-for="c in [...selected]" :key="c" class="inline-block text-xs px-2 py-1 mr-1 mb-1 rounded-full border" :class="pickClass(c)">{{ c }}</span>
      </p>

      <div class="flex flex-wrap items-center gap-3 mt-2">
        <button v-if="!checked" class="px-5 py-2.5 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="check">
          Check my picks
        </button>
        <button v-else class="px-5 py-2.5 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
          {{ index + 1 < rounds.length ? 'Next round' : 'See score' }}
        </button>
        <p v-if="checked" class="text-sm text-gray-700">
          +{{ roundPoints }} this round. Outliers: <strong>{{ trueOutliers.join(', ') }}</strong>.
        </p>
        <p class="ml-auto text-sm font-semibold text-gray-700">Score: {{ score }}</p>
      </div>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ MAX }}</p>
      <p class="text-gray-700 mt-1">{{ score === MAX ? 'Every outlier found, no false alarms.' : 'Compute the fences first, then only pick what is outside them.' }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { HUNTER_ID } from '@/content/game/lesson3'
import { CENSUS_ROUNDS as rounds } from '@/content/game/censusData'

const MAX = GAMES[HUNTER_ID].max
const W = 700
const H = 250
const PAD = 30
const AXIS = 190
const progress = useProgress()

const index = ref(0)
const selected = reactive(new Set())
const checked = ref(false)
const score = ref(0)
const roundPoints = ref(0)
const finished = ref(false)
const gained = ref(0)
const hover = ref(null)
const lastTapped = ref(null)

const r = computed(() => rounds[index.value])
const best = computed(() => progress.state.games[HUNTER_ID]?.best ?? 0)
const values = computed(() => r.value.points.map((p) => p.value))
const lo = computed(() => Math.min(...values.value, r.value.low > 0 ? r.value.low : Infinity))
const hi = computed(() => Math.max(...values.value, r.value.high))
const span = computed(() => hi.value - lo.value)
const x = (v) => PAD + ((v - (lo.value - span.value * 0.04)) / (span.value * 1.08)) * (W - 2 * PAD)
const big = computed(() => hi.value > 10000)
const show = (v) => (big.value ? `${(v / 1e6).toFixed(2)}M` : Number(v).toFixed(1).replace(/\.0$/, ''))
const ticks = computed(() => {
  const raw = span.value / 6
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 5, 10].map((k) => k * mag).find((s) => s >= raw)
  const out = []
  for (let t = Math.ceil((lo.value - span.value * 0.04) / step) * step; t <= hi.value + span.value * 0.04; t += step) out.push(+t.toFixed(6))
  return out
})
const fences = computed(() =>
  [
    { label: 'lower fence', v: r.value.low },
    { label: 'upper fence', v: r.value.high },
  ].filter((f) => f.v >= lo.value - span.value * 0.04),
)
const dots = computed(() => {
  const placed = []
  ;[...r.value.points].sort((a, b) => a.value - b.value).forEach((p) => {
    const cx = x(p.value)
    let level = 0
    while (placed.some((q) => q.level === level && Math.abs(q.cx - cx) < 17)) level++
    placed.push({ ...p, cx, level })
  })
  return placed.map((p) => ({ ...p, cy: AXIS - 10 - p.level * 17 }))
})
const trueOutliers = computed(() => r.value.points.filter((p) => p.outlier).map((p) => p.county))

function fill(d) {
  if (checked.value) {
    if (d.outlier) return '#dc2626'
    return selected.has(d.county) ? '#9ca3af' : '#d1d5db'
  }
  return selected.has(d.county) ? '#f97316' : '#374151'
}
function pickClass(c) {
  if (!checked.value) return 'border-orange-300 bg-orange-50 text-orange-800'
  return trueOutliers.value.includes(c) ? 'border-green-400 bg-green-50 text-green-800' : 'border-gray-300 bg-gray-50 text-gray-500 line-through'
}
function toggle(d) {
  if (checked.value) return
  lastTapped.value = d
  selected.has(d.county) ? selected.delete(d.county) : selected.add(d.county)
}
function check() {
  const right = [...selected].filter((c) => trueOutliers.value.includes(c)).length
  const wrong = selected.size - right
  roundPoints.value = Math.max(0, right - wrong)
  score.value += roundPoints.value
  checked.value = true
}
function next() {
  if (index.value + 1 < rounds.length) {
    index.value++
    selected.clear()
    checked.value = false
    lastTapped.value = null
  } else {
    finished.value = true
    gained.value = progress.recordGame(HUNTER_ID, score.value, MAX, GAMES[HUNTER_ID].xpPerPoint)
  }
}
function start() {
  index.value = 0
  selected.clear()
  checked.value = false
  score.value = 0
  finished.value = false
  gained.value = 0
  lastTapped.value = null
}
</script>
