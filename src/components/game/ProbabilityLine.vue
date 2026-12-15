<!-- Mini-game: place everyday events on the probability scale from 0 to 1 -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Probability Line</p>
      <p class="text-sm text-gray-500">Best: {{ best }} / {{ lineEvents.length }}</p>
    </div>

    <!-- the scale, with placed events -->
    <div class="relative mt-4 mb-2 h-16 mx-8 sm:mx-12">
      <div class="absolute left-0 right-0 top-8 h-1 bg-gray-800 rounded" />
      <div v-for="(b, k) in marks" :key="b.v" class="absolute top-5 -translate-x-1/2" :style="{ left: b.v * 100 + '%' }">
        <div class="w-0.5 h-7 bg-gray-800 mx-auto" />
        <p class="text-xs font-bold text-gray-800 text-center mt-1 whitespace-nowrap">{{ b.label }}</p>
      </div>
      <div
        v-for="(p, k) in placedDots"
        :key="k"
        class="absolute w-4 h-4 rounded-full -translate-x-1/2 border-2 border-white shadow transition-all duration-500"
        :class="p.ok ? 'bg-green-600' : 'bg-red-600'"
        :style="{ left: p.x * 100 + '%', top: '25px' }"
        :title="p.text"
      />
    </div>

    <template v-if="!finished">
      <p class="text-xs text-gray-500 mt-6">Event {{ i + 1 }} of {{ order.length }} · Score {{ score }}</p>
      <p class="text-lg font-bold text-gray-900 my-2">"{{ e.text }}"</p>
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <button
          v-for="b in BANDS"
          :key="b.id"
          class="px-2 py-3 rounded-xl border text-sm font-semibold transition-all"
          :class="btnClass(b.id)"
          :disabled="picked !== null"
          @click="pick(b.id)"
        >
          {{ b.name }}
          <span class="block text-[11px] font-normal opacity-70">{{ b.range }}</span>
        </button>
      </div>
      <div v-if="picked !== null" class="flex flex-wrap items-center gap-3 mt-3">
        <p class="text-sm" :class="picked === e.band ? 'text-green-700' : 'text-red-600'">
          {{ picked === e.band ? 'Yes.' : `It is ${nameOf(e.band)}.` }} {{ e.why }}
        </p>
        <button class="ml-auto px-5 py-2 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600" @click="next">
          {{ i + 1 < order.length ? 'Next event' : 'See score' }}
        </button>
      </div>
    </template>

    <div v-else class="text-center py-4 mt-4">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ order.length }}</p>
      <p class="text-gray-700 mt-1">{{ score === order.length ? 'You speak the language of chance.' : 'Remember: possible-but-rare is unlikely, never impossible.' }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="start">Play again</button>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { LINE_ID, BANDS, lineEvents } from '@/content/game/lesson5'

const marks = [
  { v: 0, label: '0 impossible' },
  { v: 0.5, label: '0.5 even' },
  { v: 1, label: '1 certain' },
]
const pos = { impossible: 0, unlikely: 0.2, even: 0.5, likely: 0.8, certain: 1 }
const nameOf = (id) => BANDS.find((b) => b.id === id).name.toLowerCase()
const progress = useProgress()

const order = ref([])
const i = ref(0)
const picked = ref(null)
const score = ref(0)
const placed = ref([])
const finished = ref(false)
const gained = ref(0)

const e = computed(() => order.value[i.value])
const best = computed(() => progress.state.games[LINE_ID]?.best ?? 0)
const placedDots = computed(() => placed.value.map((p) => ({ ...p, x: pos[p.band] + (Math.random() - 0.5) * 0.04 })))

function pick(id) {
  picked.value = id
  const ok = id === e.value.band
  if (ok) score.value++
  placed.value.push({ band: e.value.band, ok, text: e.value.text })
}
function btnClass(id) {
  if (picked.value === null) return 'border-gray-300 bg-gray-50 hover:border-red-400 hover:bg-red-50'
  if (id === e.value.band) return 'border-green-500 bg-green-100 text-green-800'
  if (id === picked.value) return 'border-red-300 bg-red-50 text-red-700'
  return 'border-gray-200 text-gray-400'
}
function next() {
  if (i.value + 1 < order.value.length) {
    i.value++
    picked.value = null
  } else {
    finished.value = true
    gained.value = progress.recordGame(LINE_ID, score.value, order.value.length, GAMES[LINE_ID].xpPerPoint)
  }
}
function start() {
  order.value = [...lineEvents].sort(() => Math.random() - 0.5)
  i.value = 0
  picked.value = null
  score.value = 0
  placed.value = []
  finished.value = false
  gained.value = 0
}
start()
</script>
