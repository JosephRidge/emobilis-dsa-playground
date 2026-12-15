<!-- A graded question. Pass the id of a check from any src/content/game/lessonN.js file -->
<template>
  <div
    class="rounded-2xl border p-5 mb-4 transition-colors"
    :class="solved ? 'border-green-300 bg-green-50' : 'border-gray-200 bg-gray-50'"
  >
    <div class="flex items-start justify-between gap-3">
      <p class="font-bold text-gray-800">{{ check.q }}</p>
      <span
        class="flex-shrink-0 text-xs font-semibold px-2 py-1 rounded-full"
        :class="solved ? 'bg-green-600 text-white' : 'bg-white border border-gray-300 text-gray-600'"
      >
        {{ solved ? `Done · ${earnedXp} XP` : `${baseXp} XP` }}
      </span>
    </div>

    <!-- Choice -->
    <div v-if="check.type === 'choice'" class="grid sm:grid-cols-2 gap-2 mt-3">
      <button
        v-for="opt in check.options"
        :key="opt"
        class="text-left px-4 py-2.5 rounded-xl border text-sm transition-all"
        :class="optionClass(opt)"
        :disabled="solved || revealed"
        @click="submit(opt)"
      >
        {{ opt }}
      </button>
    </div>

    <!-- Number -->
    <form v-else class="flex flex-wrap gap-2 mt-3" @submit.prevent="submit(input)">
      <input
        v-model="input"
        inputmode="decimal"
        class="flex-1 min-w-[8rem] rounded-xl border border-gray-300 px-4 py-2.5 font-mono focus:outline-none focus:border-red-500"
        :disabled="solved || revealed"
        placeholder="Your answer"
      />
      <button
        type="submit"
        class="px-5 py-2.5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:bg-gray-300"
        :disabled="solved || revealed || input === ''"
      >
        Check
      </button>
    </form>

    <p v-if="feedback" class="text-sm mt-3" :class="feedbackOk ? 'text-green-700' : 'text-red-600'">{{ feedback }}</p>
    <p v-if="showHint" class="text-sm text-gray-600 mt-1"><strong>Hint:</strong> {{ check.hint }}</p>
    <p v-if="solved || revealed" class="text-sm text-gray-700 mt-2">{{ check.explain }}</p>

    <button
      v-if="!solved && !revealed && attempts >= 3"
      class="text-xs text-gray-500 underline mt-2"
      @click="reveal"
    >
      Show the answer (no XP)
    </button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { CHECKS as checks } from '@/content/game/registry'
import { useProgress } from '@/composables/useProgress'
import { xpFor } from '@/utils/progress'

const props = defineProps({ id: { type: String, required: true } })
const check = checks[props.id]
const progress = useProgress()

const baseXp = check.xp || (check.type === 'number' ? 15 : 10)
const attempts = ref(0)
const wrong = ref([])
const input = ref('')
const feedback = ref('')
const feedbackOk = ref(false)
const revealed = ref(false)

const solved = computed(() => progress.isSolved(props.id))
const earnedXp = computed(() => progress.state.solved[props.id]?.xp ?? 0)
const showHint = computed(() => !solved.value && attempts.value >= 1 && !feedbackOk.value)

function isRight(value) {
  if (check.type === 'choice') return value === check.answer
  const n = parseFloat(String(value).replace(/,/g, ''))
  return Number.isFinite(n) && Math.abs(n - check.answer) <= (check.tolerance ?? 0) + 1e-9
}

function submit(value) {
  if (solved.value || revealed.value) return
  attempts.value++
  if (isRight(value)) {
    const xp = xpFor(baseXp, attempts.value, false)
    progress.solve(props.id, xp)
    feedbackOk.value = true
    feedback.value = attempts.value === 1 ? 'Correct, first try.' : 'Correct.'
  } else {
    if (check.type === 'choice') wrong.value.push(value)
    feedbackOk.value = false
    feedback.value = 'Not quite. Try again.'
  }
}

function reveal() {
  revealed.value = true
  progress.solve(props.id, 0)
  feedback.value = `Answer: ${check.answer}`
  feedbackOk.value = false
}

function optionClass(opt) {
  const done = solved.value || revealed.value
  if (done && opt === check.answer) return 'border-green-500 bg-green-100 text-green-800 font-semibold'
  if (wrong.value.includes(opt)) return 'border-red-300 bg-red-50 text-red-700 line-through'
  if (done) return 'border-gray-200 bg-white text-gray-400'
  return 'border-gray-300 bg-white text-gray-800 hover:border-red-400 hover:bg-red-50'
}
</script>
