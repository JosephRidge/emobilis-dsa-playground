<!-- Mini-game: look at a dot plot, tap or slide to where you think the mean is. 5 rounds, up to 2 points each. -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Guess the Mean</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ MAX }}</p>
    </div>

    <template v-if="!finished">
      <p class="text-sm text-gray-600 mb-3">
        Round {{ round + 1 }} of {{ ROUNDS }} · {{ data.label }}. Tap the chart or use the slider to place
        your guess, then lock it in. Within 5% of the range: 2 points. Within 12%: 1 point.
      </p>
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        class="w-full h-auto cursor-crosshair select-none touch-none"
        role="img"
        aria-label="Dot plot for guessing the mean"
        @pointerdown="onPointer"
      >
        <line :x1="PAD" :x2="W - PAD" :y1="AXIS" :y2="AXIS" stroke="#9ca3af" />
        <g v-for="t in ticks" :key="t">
          <line :x1="x(t)" :x2="x(t)" :y1="AXIS" :y2="AXIS + 5" stroke="#9ca3af" />
          <text :x="x(t)" :y="AXIS + 18" text-anchor="middle" font-size="11" fill="#6b7280">{{ t }}</text>
        </g>
        <circle v-for="(d, i) in dots" :key="i" :cx="d.cx" :cy="d.cy" r="7" fill="#1f2937" opacity="0.85" />
        <g v-if="guess !== null">
          <line :x1="x(guess)" :x2="x(guess)" :y1="20" :y2="AXIS" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4" />
          <text :x="x(guess) - 6" y="14" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">your guess</text>
        </g>
        <g v-if="revealed">
          <line :x1="x(trueMean)" :x2="x(trueMean)" :y1="30" :y2="AXIS" stroke="#dc2626" stroke-width="3" />
          <text :x="x(trueMean) + 6" y="44" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">mean {{ trueMean.toFixed(1) }}</text>
        </g>
      </svg>
      <input
        v-model.number="slider"
        type="range"
        :min="lo"
        :max="hi"
        step="0.5"
        class="w-full accent-red-600 mt-1"
        :disabled="revealed"
        aria-label="Your guess for the mean"
        @input="guess = slider"
      />
      <div class="flex flex-wrap items-center gap-3 mt-3">
        <button
          v-if="!revealed"
          class="px-5 py-2.5 rounded-full font-bold bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-300"
          :disabled="guess === null"
          @click="lockIn"
        >
          Lock in
        </button>
        <button v-else class="px-5 py-2.5 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
          {{ round + 1 < ROUNDS ? 'Next round' : 'See score' }}
        </button>
        <p v-if="revealed" class="text-sm" :class="lastPoints ? 'text-green-700' : 'text-red-600'">
          {{ lastPoints === 2 ? 'Bullseye: 2 points.' : lastPoints === 1 ? 'Close: 1 point.' : 'Too far this time: 0 points.' }}
          {{ data.tip }}
        </p>
        <p class="ml-auto text-sm font-semibold text-gray-700">Score: {{ score }}</p>
      </div>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ MAX }}</p>
      <p class="text-gray-700 mt-1">
        {{ score >= 9 ? 'Excellent eye for the centre.' : score >= 7 ? 'Good. Watch how long tails pull the mean.' : 'Keep practising: the mean is the balance point of the dots.' }}
      </p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { GUESS_ID } from '@/content/game/lesson2'
import { shapedSample, pick } from '@/utils/randomData'
import { mean } from '@/utils/stats'

const ROUNDS = 5
const MAX = GAMES[GUESS_ID].max
const W = 640
const H = 190
const PAD = 30
const AXIS = 160
const progress = useProgress()

const contexts = [
  { label: 'Minutes waiting for a matatu' },
  { label: 'Exam marks out of 120' },
  { label: 'Daily boda earnings (KSh hundreds)' },
  { label: 'Customers at a kiosk per hour' },
]

const round = ref(0)
const score = ref(0)
const data = ref(null)
const guess = ref(null)
const slider = ref(60)
const revealed = ref(false)
const lastPoints = ref(0)
const finished = ref(false)
const gained = ref(0)

const best = computed(() => progress.state.games[GUESS_ID]?.best ?? 0)
const lo = computed(() => Math.min(...data.value.values) - 5)
const hi = computed(() => Math.max(...data.value.values) + 5)
const trueMean = computed(() => mean(data.value.values))
const x = (v) => PAD + ((v - lo.value) / (hi.value - lo.value)) * (W - 2 * PAD)
const ticks = computed(() => {
  const step = (hi.value - lo.value) > 60 ? 20 : 10
  const out = []
  for (let t = Math.ceil(lo.value / step) * step; t <= hi.value; t += step) out.push(t)
  return out
})
const dots = computed(() => {
  const placed = []
  ;[...data.value.values].sort((a, b) => a - b).forEach((v) => {
    const cx = x(v)
    let level = 0
    while (placed.some((p) => p.level === level && Math.abs(p.cx - cx) < 14)) level++
    placed.push({ cx, level })
  })
  return placed.map((p) => ({ cx: p.cx, cy: AXIS - 9 - p.level * 15 }))
})

function newRound() {
  const shape = pick(['left', 'symmetric', 'right', 'right'])
  const values = shapedSample(shape, 14)
  const tip = shape === 'symmetric' ? 'Balanced data: the mean sits in the middle.' : 'Skewed data: the tail drags the mean towards it.'
  data.value = { label: pick(contexts).label, values, tip }
  guess.value = null
  slider.value = Math.round((Math.min(...values) + Math.max(...values)) / 2)
  revealed.value = false
}

function onPointer(e) {
  if (revealed.value) return
  const svg = e.currentTarget
  const r = svg.getBoundingClientRect()
  const sx = ((e.clientX - r.left) / r.width) * W
  const v = lo.value + ((sx - PAD) / (W - 2 * PAD)) * (hi.value - lo.value)
  guess.value = Math.round(Math.min(hi.value, Math.max(lo.value, v)) * 2) / 2
  slider.value = guess.value
}

function lockIn() {
  const range = Math.max(...data.value.values) - Math.min(...data.value.values) || 1
  const err = Math.abs(guess.value - trueMean.value) / range
  lastPoints.value = err <= 0.05 ? 2 : err <= 0.12 ? 1 : 0
  score.value += lastPoints.value
  revealed.value = true
}

function next() {
  if (round.value + 1 < ROUNDS) {
    round.value++
    newRound()
  } else {
    finished.value = true
    gained.value = progress.recordGame(GUESS_ID, score.value, MAX, GAMES[GUESS_ID].xpPerPoint)
  }
}

function start() {
  round.value = 0
  score.value = 0
  finished.value = false
  gained.value = 0
  newRound()
}

start()
</script>
