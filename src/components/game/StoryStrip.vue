<!-- A short illustrated story with an original character (Baraka). Advances only when the learner taps Next.
     Motion is gentle (a blink and a small entrance) and switched off for users who prefer reduced motion. -->
<template>
  <div class="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
    <div class="grid md:grid-cols-[1fr_1.2fr] items-center">
      <!-- Scene -->
      <svg viewBox="0 0 320 260" class="w-full h-auto bg-gray-50" role="img" :aria-label="`Baraka, ${current.mood}, with ${current.prop}`">
        <!-- ground -->
        <line x1="10" y1="232" x2="310" y2="232" stroke="#111827" stroke-width="2" />
        <!-- prop, drawn in line art with one red accent -->
        <g :key="step" class="prop-in" transform="translate(196 70)">
          <template v-if="current.prop === 'cloud'">
            <path d="M10 70 q-12 0 -12 -14 q0 -16 18 -16 q6 -22 30 -18 q14 -16 32 0 q24 -4 24 20 q14 4 10 18 q-2 10 -14 10 z" fill="white" stroke="#111827" stroke-width="2.5" />
            <g stroke="#dc2626" stroke-width="3" stroke-linecap="round">
              <line x1="30" y1="82" x2="24" y2="98" /><line x1="52" y1="82" x2="46" y2="98" /><line x1="74" y1="82" x2="68" y2="98" />
            </g>
          </template>
          <template v-else-if="current.prop === 'matatu'">
            <rect x="-6" y="40" width="112" height="56" rx="10" fill="white" stroke="#111827" stroke-width="2.5" />
            <rect x="-6" y="70" width="112" height="10" fill="#dc2626" />
            <rect x="4" y="48" width="22" height="16" rx="3" fill="none" stroke="#111827" stroke-width="2" />
            <rect x="32" y="48" width="22" height="16" rx="3" fill="none" stroke="#111827" stroke-width="2" />
            <rect x="60" y="48" width="22" height="16" rx="3" fill="none" stroke="#111827" stroke-width="2" />
            <circle cx="18" cy="100" r="10" fill="white" stroke="#111827" stroke-width="2.5" />
            <circle cx="82" cy="100" r="10" fill="white" stroke="#111827" stroke-width="2.5" />
            <text x="50" y="34" text-anchor="middle" font-size="12" font-weight="700" fill="#111827">5 min?</text>
          </template>
          <template v-else-if="current.prop === 'die'">
            <rect x="20" y="30" width="70" height="70" rx="12" fill="white" stroke="#111827" stroke-width="2.5" transform="rotate(-8 55 65)" />
            <g fill="#111827" transform="rotate(-8 55 65)">
              <circle cx="38" cy="48" r="5" /><circle cx="72" cy="48" r="5" /><circle cx="55" cy="65" r="5" fill="#dc2626" />
              <circle cx="38" cy="82" r="5" /><circle cx="72" cy="82" r="5" />
            </g>
            <text x="55" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">7?</text>
          </template>
          <template v-else-if="current.prop === 'sun'">
            <circle cx="55" cy="70" r="26" fill="white" stroke="#dc2626" stroke-width="3" />
            <g stroke="#111827" stroke-width="2.5" stroke-linecap="round">
              <line x1="55" y1="30" x2="55" y2="18" /><line x1="55" y1="110" x2="55" y2="122" />
              <line x1="15" y1="70" x2="3" y2="70" /><line x1="95" y1="70" x2="107" y2="70" />
              <line x1="27" y1="42" x2="19" y2="34" /><line x1="83" y1="98" x2="91" y2="106" />
              <line x1="83" y1="42" x2="91" y2="34" /><line x1="27" y1="98" x2="19" y2="106" />
            </g>
          </template>
          <template v-else>
            <!-- the 0 to 1 scale -->
            <line x1="-10" y1="80" x2="110" y2="80" stroke="#111827" stroke-width="3" />
            <g v-for="(t, i) in ['0', '0.5', '1']" :key="t">
              <line :x1="-10 + i * 60" :x2="-10 + i * 60" y1="72" y2="88" stroke="#111827" stroke-width="2.5" />
              <text :x="-10 + i * 60" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#111827">{{ t }}</text>
            </g>
            <circle cx="80" cy="80" r="7" fill="#dc2626" />
            <text x="-10" y="60" font-size="11" fill="#6b7280">impossible</text>
            <text x="110" y="60" text-anchor="end" font-size="11" fill="#6b7280">certain</text>
          </template>
        </g>

        <!-- Baraka -->
        <g transform="translate(40 60)">
          <!-- legs -->
          <line x1="52" y1="150" x2="44" y2="172" stroke="#111827" stroke-width="4" stroke-linecap="round" />
          <line x1="72" y1="150" x2="80" y2="172" stroke="#111827" stroke-width="4" stroke-linecap="round" />
          <!-- body: shirt with red backpack strap -->
          <path d="M32 152 q-2 -52 30 -56 q32 4 30 56 z" fill="white" stroke="#111827" stroke-width="2.5" />
          <line x1="44" y1="100" x2="52" y2="150" stroke="#dc2626" stroke-width="5" stroke-linecap="round" />
          <!-- arms: one raised when explaining -->
          <path :d="current.mood === 'explaining' ? 'M88 108 q18 -12 22 -34' : 'M88 110 q10 18 6 36'" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round" />
          <path :d="current.mood === 'thinking' ? 'M36 110 q-4 -14 16 -28' : 'M36 110 q-10 18 -6 36'" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round" />
          <!-- head -->
          <circle cx="62" cy="62" r="32" fill="#8d5524" stroke="#111827" stroke-width="2.5" />
          <!-- hair and cap -->
          <path d="M32 54 q4 -26 30 -26 q26 0 30 26 q-30 -10 -60 0 z" fill="#111827" />
          <path d="M34 44 q28 -24 56 0 l18 4 q-8 4 -20 2 q-26 -8 -54 -6 z" fill="#dc2626" stroke="#111827" stroke-width="2" />
          <!-- eyes (blink) -->
          <g class="blink">
            <ellipse cx="50" cy="64" rx="3.5" :ry="current.mood === 'surprised' ? 5 : 4" fill="white" />
            <ellipse cx="74" cy="64" rx="3.5" :ry="current.mood === 'surprised' ? 5 : 4" fill="white" />
            <circle cx="50" cy="65" r="2" fill="#111827" />
            <circle cx="74" cy="65" r="2" fill="#111827" />
          </g>
          <!-- eyebrows -->
          <path :d="current.mood === 'thinking' ? 'M44 55 l10 -3 M68 52 l10 3' : 'M44 56 l10 -2 M70 54 l10 2'" stroke="#111827" stroke-width="2.5" stroke-linecap="round" />
          <!-- mouth -->
          <path v-if="current.mood === 'surprised'" d="M58 80 a4 5 0 1 0 8 0 a4 5 0 1 0 -8 0" fill="#111827" />
          <path v-else-if="current.mood === 'thinking'" d="M54 82 q8 -3 16 0" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round" />
          <path v-else d="M52 78 q10 10 20 0" fill="none" stroke="#111827" stroke-width="2.5" stroke-linecap="round" />
        </g>
      </svg>

      <!-- Words -->
      <div class="p-5">
        <p class="text-xs text-red-600 font-semibold tracking-wider mb-2">{{ title }} · {{ step + 1 }} / {{ steps.length }}</p>
        <div :key="step" class="bubble-in relative bg-gray-50 border border-gray-200 rounded-2xl p-4 min-h-[6.5rem]">
          <p class="text-gray-800 text-lg leading-snug">{{ current.text }}</p>
        </div>
        <div class="flex items-center gap-2 mt-4">
          <button class="px-4 py-2 rounded-full text-sm font-semibold bg-gray-100 text-gray-700 disabled:opacity-40" :disabled="step === 0" @click="step--">
            Back
          </button>
          <button class="px-5 py-2 rounded-full text-sm font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-40" :disabled="step === steps.length - 1" @click="step++">
            Next
          </button>
          <div class="flex gap-1.5 ml-auto">
            <span v-for="(s, i) in steps" :key="i" class="w-2 h-2 rounded-full" :class="i === step ? 'bg-red-600' : 'bg-gray-300'" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  title: { type: String, default: 'Story' },
  // [{ text, mood: 'happy'|'thinking'|'surprised'|'explaining', prop: 'cloud'|'matatu'|'die'|'sun'|'scale' }]
  steps: { type: Array, required: true },
})
const step = ref(0)
const current = computed(() => props.steps[step.value])
</script>

<style scoped>
.blink {
  transform-origin: 62px 64px;
  animation: blink 5s infinite;
}
@keyframes blink {
  0%, 94%, 100% { transform: scaleY(1); }
  97% { transform: scaleY(0.1); }
}
.prop-in {
  animation: pop 0.35s ease-out;
}
.bubble-in {
  animation: fade 0.3s ease-out;
}
@keyframes pop {
  from { opacity: 0; transform: translate(196px, 80px); }
  to { opacity: 1; transform: translate(196px, 70px); }
}
@keyframes fade {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .blink, .prop-in, .bubble-in { animation: none; }
}
</style>
