<!-- Dice Lab: roll 1, 2 or 5 dice many times and watch the shape of the totals (a first look at distributions) -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
      <p class="text-xl font-black text-gray-900">Dice Lab</p>
      <p class="text-sm text-gray-500">{{ rolls.toLocaleString() }} rolls of {{ n }} {{ n === 1 ? 'die' : 'dice' }}</p>
    </div>

    <div class="flex flex-wrap items-center gap-2 mb-4">
      <span class="text-sm text-gray-600">Number of dice:</span>
      <button
        v-for="k in [1, 2, 5]"
        :key="k"
        class="px-4 py-1.5 rounded-full text-sm font-semibold"
        :class="n === k ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
        @click="setDice(k)"
      >
        {{ k }}
      </button>
      <span class="w-px h-6 bg-gray-200 mx-1" />
      <button v-for="r in [1, 100, 1000]" :key="r" class="px-3 py-1.5 rounded-full text-sm font-bold bg-gray-900 text-white hover:bg-red-600" @click="roll(r)">
        Roll {{ r.toLocaleString() }}
      </button>
    </div>

    <!-- the last roll -->
    <div class="flex flex-wrap items-center gap-2 mb-4 min-h-[3.5rem]">
      <svg v-for="(f, k) in last" :key="k + '-' + rolls" viewBox="0 0 50 50" class="w-12 h-12 die-in">
        <rect x="3" y="3" width="44" height="44" rx="9" fill="white" stroke="#111827" stroke-width="3" />
        <circle v-for="(p, j) in PIPS[f]" :key="j" :cx="p[0]" :cy="p[1]" r="4.5" :fill="f === 6 ? '#dc2626' : '#111827'" />
      </svg>
      <p v-if="last.length" class="text-sm text-gray-700 ml-2">Total: <strong>{{ last.reduce((a, b) => a + b, 0) }}</strong></p>
    </div>

    <!-- histogram of totals -->
    <svg viewBox="0 0 420 180" class="w-full h-auto" role="img" :aria-label="`Chart of totals for ${n} dice`">
      <line x1="10" y1="150" x2="410" y2="150" stroke="#9ca3af" />
      <g v-for="(t, k) in totals" :key="t">
        <rect
          :x="10 + k * barW + 1"
          :y="150 - ((counts[t] || 0) / maxCount) * 130"
          :width="barW - 2"
          :height="((counts[t] || 0) / maxCount) * 130"
          :fill="t === mode ? '#dc2626' : '#9ca3af'"
          class="transition-all duration-300"
        />
        <text v-if="showLabel(t)" :x="10 + k * barW + barW / 2" y="166" text-anchor="middle" font-size="10" fill="#6b7280">{{ t }}</text>
      </g>
    </svg>
    <p class="text-sm text-gray-700 mt-2">
      <strong>{{ shapeName }}.</strong> {{ shapeText }}
    </p>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'

const PIPS = {
  1: [[25, 25]],
  2: [[15, 15], [35, 35]],
  3: [[14, 14], [25, 25], [36, 36]],
  4: [[15, 15], [35, 15], [15, 35], [35, 35]],
  5: [[14, 14], [36, 14], [25, 25], [14, 36], [36, 36]],
  6: [[15, 13], [35, 13], [15, 25], [35, 25], [15, 37], [35, 37]],
}
const n = ref(1)
const rolls = ref(0)
const last = ref([])
const counts = reactive({})

const totals = computed(() => Array.from({ length: 5 * n.value + 1 }, (_, k) => n.value + k))
const barW = computed(() => 400 / totals.value.length)
const maxCount = computed(() => Math.max(1, ...totals.value.map((t) => counts[t] || 0)))
const mode = computed(() => (rolls.value ? totals.value.reduce((a, t) => ((counts[t] || 0) > (counts[a] || 0) ? t : a), totals.value[0]) : null))
const showLabel = (t) => n.value < 5 || t % 5 === 0
const shapeName = computed(() => ({ 1: 'Uniform', 2: 'Triangle, peak at 7', 5: 'Bell shape (normal)' })[n.value])
const shapeText = computed(
  () =>
    ({
      1: 'Every face is equally likely (1/6 each), so with enough rolls the bars come out the same height.',
      2: 'There are 6 ways to make 7 but only 1 way to make 2 or 12, so the middle totals happen more often.',
      5: 'Middle totals have many ways to happen and extremes very few, so the chart becomes a bell. You will meet this normal distribution again and again.',
    })[n.value],
)

function setDice(k) {
  n.value = k
  rolls.value = 0
  last.value = []
  Object.keys(counts).forEach((key) => delete counts[key])
}

function roll(times) {
  for (let r = 0; r < times; r++) {
    const faces = Array.from({ length: n.value }, () => 1 + Math.floor(Math.random() * 6))
    const t = faces.reduce((a, b) => a + b, 0)
    counts[t] = (counts[t] || 0) + 1
    rolls.value++
    if (r === times - 1) last.value = faces
  }
}
</script>

<style scoped>
.die-in {
  animation: shake 0.4s ease-out;
}
@keyframes shake {
  0% { transform: rotate(-20deg) scale(0.8); opacity: 0.4; }
  60% { transform: rotate(8deg) scale(1.05); }
  100% { transform: none; opacity: 1; }
}
@media (prefers-reduced-motion: reduce) {
  .die-in { animation: none; }
}
</style>
