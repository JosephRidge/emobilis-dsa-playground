<!-- Mini-game: five flawed charts. What is the problem with each one? -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Spot the Problem</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ rounds.length }}</p>
    </div>

    <template v-if="!finished">
      <p class="text-sm text-gray-600 mb-3">
        Chart {{ i + 1 }} of {{ rounds.length }}. Each chart has one big problem. What is it? Score: {{ score }}
      </p>
      <div class="grid md:grid-cols-2 gap-4 items-start">
        <img :src="r.img" :alt="r.alt" class="w-full rounded-xl border border-gray-200 bg-white" />
        <div class="space-y-2">
          <button
            v-for="opt in shuffled"
            :key="opt"
            class="w-full text-left px-4 py-3 rounded-xl border text-sm transition-all"
            :class="btnClass(opt)"
            :disabled="picked !== null"
            @click="pick(opt)"
          >
            {{ opt }}
          </button>
          <div v-if="picked !== null">
            <p class="text-sm mt-2" :class="picked === r.answer ? 'text-green-700' : 'text-red-600'">
              {{ picked === r.answer ? 'Spotted.' : 'Not this one.' }} {{ r.explain }}
            </p>
            <button class="mt-3 px-5 py-2 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
              {{ i + 1 < rounds.length ? 'Next chart' : 'See score' }}
            </button>
          </div>
        </div>
      </div>
      <p class="text-xs text-gray-400 mt-3">All charts use made-up data.</p>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ rounds.length }}</p>
      <p class="text-gray-700 mt-1">{{ score === rounds.length ? 'Nothing gets past you.' : 'Ask of every chart: does a glance give the right idea?' }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { PROBLEM_ID, problemRounds as rounds } from '@/content/game/lesson4'

const progress = useProgress()
const i = ref(0)
const picked = ref(null)
const score = ref(0)
const finished = ref(false)
const gained = ref(0)
const shuffled = ref([])

const r = computed(() => rounds[i.value])
const best = computed(() => progress.state.games[PROBLEM_ID]?.best ?? 0)

function shuffle() {
  shuffled.value = [...r.value.options].sort(() => Math.random() - 0.5)
}
function pick(opt) {
  picked.value = opt
  if (opt === r.value.answer) score.value++
}
function btnClass(opt) {
  if (picked.value === null) return 'border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50'
  if (opt === r.value.answer) return 'border-green-500 bg-green-100 text-green-800'
  if (opt === picked.value) return 'border-red-300 bg-red-50 text-red-700'
  return 'border-gray-200 text-gray-400'
}
function next() {
  if (i.value + 1 < rounds.length) {
    i.value++
    picked.value = null
    shuffle()
  } else {
    finished.value = true
    gained.value = progress.recordGame(PROBLEM_ID, score.value, rounds.length, GAMES[PROBLEM_ID].xpPerPoint)
  }
}
function start() {
  i.value = 0
  picked.value = null
  score.value = 0
  finished.value = false
  gained.value = 0
  shuffle()
}
start()
</script>
