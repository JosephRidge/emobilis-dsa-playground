<!-- Coin Lab: flip a fair coin 1, 10, 100 or 1000 times and watch the share of heads settle near 0.5 -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
      <p class="text-xl font-black text-gray-900">Coin Lab</p>
      <p class="text-sm text-gray-500">{{ total.toLocaleString() }} flips{{ done ? '' : ` · flip ${COIN_TARGET.toLocaleString()} to finish` }}</p>
    </div>

    <div class="grid md:grid-cols-[auto_1fr] gap-6 items-center">
      <div class="flex flex-col items-center gap-3">
        <div class="coin-wrap">
          <div class="coin" :class="{ flipping }" :style="{ transform: `rotateY(${side === 'H' ? 0 : 180}deg)` }">
            <div class="face front">H</div>
            <div class="face back">T</div>
          </div>
        </div>
        <div class="flex flex-wrap justify-center gap-2">
          <button v-for="n in [1, 10, 100, 1000]" :key="n" class="px-3 py-2 rounded-full text-sm font-bold bg-gray-900 text-white hover:bg-red-600" @click="flip(n)">
            Flip {{ n.toLocaleString() }}
          </button>
        </div>
        <button class="text-xs text-gray-500 underline" @click="reset">Start again</button>
      </div>

      <div>
        <div class="grid grid-cols-3 gap-2 text-center mb-3">
          <div class="rounded-xl bg-gray-50 border p-2"><p class="text-xs text-gray-500">Heads</p><p class="text-xl font-black">{{ heads.toLocaleString() }}</p></div>
          <div class="rounded-xl bg-gray-50 border p-2"><p class="text-xs text-gray-500">Tails</p><p class="text-xl font-black">{{ (total - heads).toLocaleString() }}</p></div>
          <div class="rounded-xl bg-red-50 border border-red-200 p-2">
            <p class="text-xs text-gray-500">Experimental P(H)</p>
            <p class="text-xl font-black text-red-600">{{ total ? (heads / total).toFixed(3) : '-' }}</p>
          </div>
        </div>
        <svg viewBox="0 0 400 150" class="w-full h-auto" role="img" aria-label="Share of heads after each flip">
          <line x1="36" y1="10" x2="36" y2="130" stroke="#9ca3af" />
          <line x1="36" y1="130" x2="390" y2="130" stroke="#9ca3af" />
          <line x1="36" y1="70" x2="390" y2="70" stroke="#2563eb" stroke-dasharray="5 4" />
          <text x="30" y="14" text-anchor="end" font-size="10" fill="#6b7280">1</text>
          <text x="30" y="73" text-anchor="end" font-size="10" fill="#2563eb">0.5</text>
          <text x="30" y="133" text-anchor="end" font-size="10" fill="#6b7280">0</text>
          <text x="390" y="146" text-anchor="end" font-size="10" fill="#6b7280">flips: {{ total.toLocaleString() }}</text>
          <polyline v-if="path.length > 1" :points="path" fill="none" stroke="#dc2626" stroke-width="2" />
        </svg>
        <p class="text-sm text-gray-600 mt-1">
          The red line is the share of heads so far. The blue line is the theoretical probability, 0.5.
          Early on, luck pulls it around; with many flips it settles near 0.5.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { GAMES } from '@/content/game/registry'
import { COIN_ID, COIN_TARGET } from '@/content/game/lesson5'

const progress = useProgress()
const total = ref(0)
const heads = ref(0)
const history = ref([]) // share of heads after each flip (thinned for drawing)
const side = ref('H')
const flipping = ref(false)
const done = computed(() => (progress.state.games[COIN_ID]?.best || 0) >= 1)

const path = computed(() => {
  const h = history.value
  if (!h.length) return ''
  return h.map((p) => `${36 + (p.n / Math.max(total.value, 10)) * 354},${130 - p.share * 120}`).join(' ')
})

function flip(n) {
  for (let k = 0; k < n; k++) {
    const isH = Math.random() < 0.5
    if (isH) heads.value++
    total.value++
    side.value = isH ? 'H' : 'T'
    // keep every early point, then thin out so the line stays light
    if (total.value <= 200 || total.value % Math.ceil(total.value / 200) === 0) {
      history.value.push({ n: total.value, share: heads.value / total.value })
    }
  }
  flipping.value = false
  requestAnimationFrame(() => (flipping.value = true))
  setTimeout(() => (flipping.value = false), 600)
  if (total.value >= COIN_TARGET && !done.value) {
    progress.recordGame(COIN_ID, 1, 1, GAMES[COIN_ID].xpPerPoint)
  }
}

function reset() {
  total.value = 0
  heads.value = 0
  history.value = []
}
</script>

<style scoped>
.coin-wrap {
  perspective: 600px;
  width: 110px;
  height: 110px;
}
.coin {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.5s ease;
}
.coin.flipping {
  animation: spin 0.6s ease-out;
}
.face {
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
  font-weight: 900;
  backface-visibility: hidden;
  border: 4px solid #111827;
}
.front {
  background: #fff;
  color: #dc2626;
}
.back {
  background: #111827;
  color: #fff;
  transform: rotateY(180deg);
}
@keyframes spin {
  from { transform: rotateY(0deg) translateY(0); }
  50% { transform: rotateY(540deg) translateY(-18px); }
  to { transform: rotateY(1080deg) translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .coin.flipping { animation: none; }
  .coin { transition: none; }
}
</style>
