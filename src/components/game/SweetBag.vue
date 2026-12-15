<!-- Sweet Bag: pick sweets with or without putting them back, and watch P(red) change (dependent vs independent) -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
      <p class="text-xl font-black text-gray-900">Sweet Bag</p>
      <label class="text-sm text-gray-700 flex items-center gap-2 cursor-pointer">
        <input v-model="replace" type="checkbox" class="accent-red-600 w-4 h-4" @change="reset" />
        Put each sweet back after picking
      </label>
    </div>

    <div class="grid md:grid-cols-2 gap-6 items-center">
      <svg viewBox="0 0 220 200" class="w-full max-w-xs mx-auto h-auto" role="img" :aria-label="`Bag with ${reds} red and ${blues} blue sweets`">
        <path d="M40 60 q-20 130 70 130 q90 0 70 -130 z" fill="white" stroke="#111827" stroke-width="3" />
        <path d="M40 60 q70 -24 140 0" fill="none" stroke="#111827" stroke-width="3" />
        <path d="M60 52 q50 -40 100 0" fill="none" stroke="#dc2626" stroke-width="3" />
        <circle
          v-for="(s, k) in bag"
          :key="s.id"
          :cx="slots[k][0]"
          :cy="slots[k][1]"
          r="15"
          :fill="s.colour === 'red' ? '#dc2626' : '#2563eb'"
          stroke="#111827"
          stroke-width="2"
          class="transition-all duration-300"
        />
        <circle
          v-if="lastPick"
          :key="'pick' + picks.length"
          cx="110"
          cy="20"
          r="15"
          :fill="lastPick === 'red' ? '#dc2626' : '#2563eb'"
          stroke="#111827"
          stroke-width="2"
          class="pop-out"
        />
      </svg>

      <div>
        <div class="rounded-xl bg-red-50 border border-red-200 p-3 mb-3">
          <p class="text-xs text-gray-500">P(red) on the next pick</p>
          <p class="text-2xl font-black text-red-600">
            {{ bag.length ? `${reds} / ${bag.length} = ${(reds / bag.length).toFixed(2)}` : 'bag empty' }}
          </p>
        </div>
        <p class="text-sm text-gray-700 mb-2">
          Picks so far:
          <span v-if="!picks.length" class="text-gray-400">none</span>
          <span v-for="(p, k) in picks" :key="k" class="inline-block w-3.5 h-3.5 rounded-full mx-0.5 align-middle border border-gray-800" :class="p === 'red' ? 'bg-red-600' : 'bg-blue-600'" />
        </p>
        <div class="flex gap-2">
          <button class="px-5 py-2 rounded-full font-bold bg-gray-900 text-white hover:bg-red-600 disabled:bg-gray-300" :disabled="!bag.length" @click="pick">Pick a sweet</button>
          <button class="px-4 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-700" @click="reset">Refill the bag</button>
        </div>
        <p class="text-sm text-gray-600 mt-3">
          {{ replace
            ? 'With replacement, the bag never changes, so P(red) stays 3/5 on every pick: the picks are independent.'
            : 'Without replacement, every pick changes what is left, so P(red) changes too: the picks are dependent.' }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const slots = [[80, 140], [110, 150], [140, 140], [95, 112], [125, 112]]
const replace = ref(false)
const bag = ref([])
const picks = ref([])
const lastPick = ref(null)

const reds = computed(() => bag.value.filter((s) => s.colour === 'red').length)
const blues = computed(() => bag.value.length - reds.value)

function reset() {
  bag.value = ['red', 'red', 'red', 'blue', 'blue'].map((colour, id) => ({ id, colour }))
  picks.value = []
  lastPick.value = null
}

function pick() {
  const k = Math.floor(Math.random() * bag.value.length)
  const s = bag.value[k]
  picks.value.push(s.colour)
  lastPick.value = s.colour
  if (!replace.value) bag.value.splice(k, 1)
}

reset()
</script>

<style scoped>
.pop-out {
  animation: rise 0.45s ease-out;
}
@keyframes rise {
  from { transform: translateY(100px); opacity: 0; }
  to { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .pop-out { animation: none; }
}
</style>
