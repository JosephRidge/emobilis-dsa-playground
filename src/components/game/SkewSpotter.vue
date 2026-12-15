<!-- Mini-game: 10 quick dot plots. Is each one left-skewed, symmetric or right-skewed? -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Skew Spotter</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ ROUNDS }}</p>
    </div>

    <template v-if="!finished">
      <p class="text-sm text-gray-600 mb-2">
        Shape {{ round + 1 }} of {{ ROUNDS }}. Where is the long tail? Score: {{ score }}
      </p>
      <DotPlot :values="values" :show-centre="answered" :show-curve="true" aria-label="Dot plot to classify" />
      <div class="grid grid-cols-3 gap-2 mt-3">
        <button
          v-for="opt in options"
          :key="opt.id"
          class="px-3 py-3 rounded-xl border text-sm font-semibold transition-all"
          :class="btnClass(opt.id)"
          :disabled="answered"
          @click="answer(opt.id)"
        >
          {{ opt.name }}
        </button>
      </div>
      <div v-if="answered" class="flex flex-wrap items-center gap-3 mt-3">
        <p class="text-sm" :class="correct ? 'text-green-700' : 'text-red-600'">
          {{ correct ? 'Correct.' : `It was ${nameOf(shape)}.` }} {{ explain }}
        </p>
        <button class="ml-auto px-5 py-2 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
          {{ round + 1 < ROUNDS ? 'Next' : 'See score' }}
        </button>
      </div>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ ROUNDS }}</p>
      <p class="text-gray-700 mt-1">{{ score === ROUNDS ? 'Perfect: you can read shapes at a glance.' : 'Tip: follow the long, low side of the orange line.' }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import DotPlot from '@/components/DotPlot.vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { SKEW_ID } from '@/content/game/lesson2'
import { shapedSample } from '@/utils/randomData'

const ROUNDS = GAMES[SKEW_ID].max
const options = [
  { id: 'left', name: 'Left-skewed' },
  { id: 'symmetric', name: 'Symmetric' },
  { id: 'right', name: 'Right-skewed' },
]
const nameOf = (id) => options.find((o) => o.id === id).name.toLowerCase()
const progress = useProgress()

const plan = ref([])
const round = ref(0)
const values = ref([])
const shape = ref('symmetric')
const picked = ref(null)
const answered = ref(false)
const score = ref(0)
const finished = ref(false)
const gained = ref(0)

const best = computed(() => progress.state.games[SKEW_ID]?.best ?? 0)
const correct = computed(() => picked.value === shape.value)
const explain = computed(
  () =>
    ({
      left: 'Long tail to the left: the mean (red) is pulled below the median (blue).',
      symmetric: 'Balanced: mean, median and mode sit together.',
      right: 'Long tail to the right: the mean (red) is pulled above the median (blue).',
    })[shape.value],
)

function load() {
  shape.value = plan.value[round.value]
  values.value = shapedSample(shape.value, 40)
  picked.value = null
  answered.value = false
}

function answer(id) {
  picked.value = id
  answered.value = true
  if (id === shape.value) score.value++
}

function btnClass(id) {
  if (!answered.value) return 'border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50'
  if (id === shape.value) return 'border-green-500 bg-green-100 text-green-800'
  if (id === picked.value) return 'border-red-300 bg-red-50 text-red-700'
  return 'border-gray-200 text-gray-400'
}

function next() {
  if (round.value + 1 < ROUNDS) {
    round.value++
    load()
  } else {
    finished.value = true
    gained.value = progress.recordGame(SKEW_ID, score.value, ROUNDS, GAMES[SKEW_ID].xpPerPoint)
  }
}

function start() {
  // a fair mix of all three shapes, shuffled
  const base = ['left', 'left', 'left', 'symmetric', 'symmetric', 'symmetric', 'right', 'right', 'right', 'right']
  plan.value = base.sort(() => Math.random() - 0.5)
  round.value = 0
  score.value = 0
  finished.value = false
  gained.value = 0
  load()
}

start()
</script>
