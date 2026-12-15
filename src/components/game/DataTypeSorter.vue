<!-- Mini-game: tap a card, then tap the bin it belongs in. Works on phones and with a mouse. -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
      <p class="text-xl font-black text-gray-900">Data Type Sorter</p>
      <p class="text-sm text-gray-500">
        Best: {{ best }} / {{ cards.length }}
        <span v-if="plays"> · played {{ plays }}x</span>
      </p>
    </div>
    <p class="text-sm text-gray-600 mb-4">
      Tap a card, then tap the box it belongs in. You score a point for every card placed right on the
      first try. {{ xpPerPoint }} XP per point when you beat your best.
    </p>

    <template v-if="!finished">
      <div class="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5 min-h-[3rem]">
        <button
          v-for="c in remaining"
          :key="c.text"
          class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border text-xs sm:text-sm font-medium transition-all"
          :class="[
            selected === c ? 'border-red-600 bg-red-600 text-white shadow-md' : 'border-gray-300 bg-gray-50 text-gray-800 hover:border-red-400',
            shake === c.text ? 'animate-pulse border-red-500' : '',
          ]"
          @click="selected = c"
        >
          {{ c.text }}
        </button>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          v-for="b in bins"
          :key="b.id"
          class="rounded-xl border-2 border-dashed p-2 sm:p-3 text-left min-h-[6rem] sm:min-h-[8rem] transition-all"
          :class="selected ? 'border-red-400 bg-red-50 hover:bg-red-100' : 'border-gray-300 bg-gray-50'"
          @click="drop(b.id)"
        >
          <p class="font-bold text-gray-900">{{ b.name }}</p>
          <p class="text-xs text-gray-500 mb-2">{{ b.hint }}</p>
          <p v-for="c in placed[b.id]" :key="c.text" class="text-xs bg-white border border-gray-200 rounded-lg px-2 py-1 mb-1">
            {{ c.text }}
          </p>
        </button>
      </div>
      <p class="text-sm mt-3 min-h-[1.25rem]" :class="lastOk ? 'text-green-700' : 'text-red-600'">{{ message }}</p>
    </template>

    <div v-else class="text-center py-6">
      <p class="text-4xl font-black text-red-600">{{ score }} / {{ cards.length }}</p>
      <p class="text-gray-700 mt-1">{{ verdict }}</p>
      <p v-if="gained" class="text-sm text-green-700 mt-1">New best: +{{ gained }} XP</p>
      <button class="mt-4 px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700" @click="startRound">
        Play again
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { sorterBins as bins, sorterCards, SORTER_ID, SORTER_XP_PER_POINT as xpPerPoint } from '@/content/game/lesson1'
import { useProgress } from '@/composables/useProgress'

const progress = useProgress()
const cards = sorterCards

const remaining = ref([])
const placed = reactive({})
const missed = new Set()
const selected = ref(null)
const message = ref('')
const lastOk = ref(true)
const shake = ref('')
const finished = ref(false)
const score = ref(0)
const gained = ref(0)

const best = computed(() => progress.state.games[SORTER_ID]?.best ?? 0)
const plays = computed(() => progress.state.games[SORTER_ID]?.plays ?? 0)
const verdict = computed(() => {
  if (score.value === cards.length) return 'Perfect sort. You know your data types.'
  if (score.value >= 9) return 'Very good. Check the ones you missed and go again.'
  return 'Good start. Re-read the types of data and try another round.'
})

function shuffle(a) {
  const x = [...a]
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[x[i], x[j]] = [x[j], x[i]]
  }
  return x
}

function startRound() {
  remaining.value = shuffle(cards)
  bins.forEach((b) => (placed[b.id] = []))
  missed.clear()
  selected.value = null
  message.value = ''
  finished.value = false
  score.value = 0
  gained.value = 0
}

function drop(binId) {
  const c = selected.value
  if (!c) {
    message.value = 'Tap a card first.'
    lastOk.value = false
    return
  }
  if (c.bin === binId) {
    placed[binId].push(c)
    remaining.value = remaining.value.filter((x) => x !== c)
    if (!missed.has(c.text)) score.value++
    message.value = `Right: "${c.text}" is ${binId}.`
    lastOk.value = true
    selected.value = null
    if (!remaining.value.length) finish()
  } else {
    missed.add(c.text)
    message.value = `Not ${binId}. Try another box.`
    lastOk.value = false
    shake.value = c.text
    setTimeout(() => (shake.value = ''), 600)
  }
}

function finish() {
  finished.value = true
  gained.value = progress.recordGame(SORTER_ID, score.value, cards.length, xpPerPoint)
}

startRound()
</script>
