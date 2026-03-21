<template>
  <div class="section-card">
    <p class="section-number">Step 03</p>
    <h2 class="section-title">🧠 Ask Claude AI</h2>
    <p class="section-desc">
      Now hand your text to a real AI. Claude analyses it and answers your questions —
      using the same probability principles you just saw in the word cloud, but at a
      <strong class="text-white">massive scale</strong>.
    </p>

    <!-- No text warning -->
    <div v-if="!analysedText" class="bg-brand-panel2 border border-white/10 rounded-xl p-4 text-brand-muted text-sm mb-4">
      ⬆️ Complete Step 2 first — analyse some text to send to Claude.
    </div>

    <template v-else>
      <!-- Text preview -->
      <div class="bg-brand-panel2 rounded-xl p-3 text-xs text-brand-muted mb-4 border border-white/5">
        <span class="text-brand-ai font-mono uppercase tracking-wider text-xs">Your text: </span>
        {{ analysedText.slice(0, 120) }}{{ analysedText.length > 120 ? '...' : '' }}
      </div>

      <!-- Prompt buttons -->
      <div class="mb-4">
        <p class="font-mono text-xs text-brand-muted uppercase tracking-wider mb-2">Quick prompts:</p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="prompt in quickPrompts"
            :key="prompt"
            class="pill-btn border text-xs transition-all"
            :class="selectedPrompt === prompt
              ? 'border-brand-ai text-brand-ai bg-brand-ai/10'
              : 'border-white/10 text-brand-muted hover:text-white hover:border-white/30'"
            @click="selectedPrompt = prompt"
          >
            {{ prompt }}
          </button>
        </div>
      </div>

      <!-- Custom question -->
      <div class="flex gap-2 mb-4">
        <input
          v-model="customQuestion"
          type="text"
          placeholder="Or type your own question..."
          class="flex-1 bg-brand-panel2 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-brand-muted focus:outline-none focus:border-brand-ai/50 transition-colors"
          @keyup.enter="askClaude"
        />
        <button
          class="pill-btn bg-brand-ai text-brand-bg font-black hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
          :disabled="loading || (!selectedPrompt && !customQuestion.trim())"
          @click="askClaude"
        >
          <span v-if="loading" class="animate-pulse">Thinking...</span>
          <span v-else>Ask Claude →</span>
        </button>
      </div>

      <!-- API key notice -->
      <div v-if="noApiKey" class="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-amber-300 text-xs mb-4">
        ⚠️ No API key configured. Add <code class="bg-white/10 px-1 rounded">ANTHROPIC_API_KEY</code> to your backend <code>.env</code> file.
      </div>

      <!-- Response -->
      <div v-if="response" class="space-y-3">
        <!-- AI response bubble -->
        <div class="bg-brand-panel2 border border-brand-ai/20 rounded-xl p-4">
          <div class="flex items-center gap-2 mb-3">
            <div class="w-6 h-6 rounded-full bg-brand-ai flex items-center justify-center text-brand-bg text-xs font-bold">C</div>
            <span class="font-mono text-xs text-brand-ai uppercase tracking-wider">Claude</span>
          </div>
          <p class="text-sm text-white leading-relaxed whitespace-pre-wrap">{{ response }}</p>
        </div>

        <!-- Teaching callout -->
        <div class="teach-box">
          <strong class="text-brand-ai">What just happened?</strong> Claude read your
          {{ wordCount }} words, then predicted the most probable response token-by-token —
          the same way your word cloud showed which words appear most often, but across
          <strong class="text-white">trillions of training examples</strong>.
          Every word Claude wrote was the highest-probability next word given everything before it.
        </div>
      </div>

      <!-- Error -->
      <div v-if="error" class="bg-red-500/10 border border-red-500/30 rounded-xl p-3 text-red-300 text-sm mt-3">
        {{ error }}
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

const props = defineProps({ analysedText: String })
defineEmits(['completed'])

const selectedPrompt = ref('')
const customQuestion = ref('')
const response  = ref('')
const loading   = ref(false)
const error     = ref('')
const noApiKey  = ref(false)

const wordCount = computed(() => props.analysedText?.split(/\s+/).length ?? 0)

const quickPrompts = [
  '📊 What are the main topics?',
  '🔑 What are the 5 most important words and why?',
  '😊 What is the overall tone or mood?',
  '🔮 Predict the next sentence',
  '🧒 Explain this to a 10-year-old',
]

async function askClaude() {
  const question = customQuestion.value.trim() || selectedPrompt.value
  if (!question || !props.analysedText) return

  loading.value  = true
  response.value = ''
  error.value    = ''
  noApiKey.value = false

  try {
    const res = await axios.post('/api/claude', {
      text:     props.analysedText,
      question: question
    })
    response.value = res.data.response
  } catch (e) {
    if (e.response?.status === 503) {
      noApiKey.value = true
    } else {
      error.value = e.response?.data?.error || 'Something went wrong. Is the backend running?'
    }
  } finally {
    loading.value = false
  }
}
</script>
