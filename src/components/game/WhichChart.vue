<!-- Mini-game: 12 reader questions, pick the best first chart (or a table). Builds a streak counter. -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Which Chart?</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ questions.length }}</p>
    </div>

    <template v-if="!finished">
      <div class="flex justify-between text-xs text-gray-500 mb-2">
        <span>Question {{ i + 1 }} of {{ order.length }}</span>
        <span>Score {{ score }} · Streak {{ streak }}</span>
      </div>
      <div class="h-1.5 rounded-full bg-gray-200 mb-4 overflow-hidden">
        <div class="h-full bg-red-600 transition-all" :style="{ width: (i / order.length) * 100 + '%' }" />
      </div>
      <p class="text-lg font-bold text-gray-900 mb-4">"{{ q.q }}"</p>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        <button
          v-for="t in CHART_TYPES"
          :key="t"
          class="px-3 py-3 rounded-xl border text-sm font-semibold transition-all"
          :class="btnClass(t)"
          :disabled="picked !== null"
          @click="pick(t)"
        >
          {{ t }}
        </button>
      </div>
      <div v-if="picked !== null" class="flex flex-wrap items-center gap-3 mt-3">
        <p class="text-sm" :class="picked === q.a ? 'text-green-700' : 'text-red-600'">
          {{ picked === q.a ? 'Correct.' : `Best choice: ${q.a}.` }} {{ reasons[q.a] }}
        </p>
        <button class="ml-auto px-5 py-2 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
          {{ i + 1 < order.length ? 'Next' : 'See score' }}
        </button>
      </div>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ order.length }}</p>
      <p class="text-gray-700 mt-1">Longest streak: {{ longest }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { CHART_ID, CHART_TYPES, chartQuestions as questions } from '@/content/game/lesson4'

const reasons = {
  'Line chart': 'Change over time: time left to right, joined by a line.',
  'Bar chart': 'Comparing categories: sorted bars on a common scale.',
  Histogram: 'Spread of one measure: how many values fall in each range.',
  'Scatter chart': 'Relationship between two numbers: one dot per item.',
  'Stacked bar': 'Parts of a whole: segments that add up to the total.',
  Table: 'Exact values to look up: a table beats any chart.',
}
const progress = useProgress()
const order = ref([])
const i = ref(0)
const picked = ref(null)
const score = ref(0)
const streak = ref(0)
const longest = ref(0)
const finished = ref(false)
const gained = ref(0)

const q = computed(() => order.value[i.value])
const best = computed(() => progress.state.games[CHART_ID]?.best ?? 0)

function pick(t) {
  picked.value = t
  if (t === q.value.a) {
    score.value++
    streak.value++
    longest.value = Math.max(longest.value, streak.value)
  } else {
    streak.value = 0
  }
}
function btnClass(t) {
  if (picked.value === null) return 'border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50'
  if (t === q.value.a) return 'border-green-500 bg-green-100 text-green-800'
  if (t === picked.value) return 'border-red-300 bg-red-50 text-red-700'
  return 'border-gray-200 text-gray-400'
}
function next() {
  if (i.value + 1 < order.value.length) {
    i.value++
    picked.value = null
  } else {
    finished.value = true
    gained.value = progress.recordGame(CHART_ID, score.value, questions.length, GAMES[CHART_ID].xpPerPoint)
  }
}
function start() {
  order.value = [...questions].sort(() => Math.random() - 0.5)
  i.value = 0
  picked.value = null
  score.value = 0
  streak.value = 0
  longest.value = 0
  finished.value = false
  gained.value = 0
}
start()
</script>
