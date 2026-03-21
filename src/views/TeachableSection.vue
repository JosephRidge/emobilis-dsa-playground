<template>
  <div class="section-card">
    <!-- Header -->
    <p class="section-number">Step 01</p>
    <h2 class="section-title">🤖 Teachable Machine</h2>
    <p class="section-desc">
      Train a machine learning model using your own images, sounds or poses —
      no code needed. This shows how AI learns from <strong class="text-white">examples</strong>,
      not rules someone wrote.
    </p>

    <!-- How it works -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
      <div v-for="step in howItWorks" :key="step.label"
        class="bg-brand-panel2 rounded-xl p-4 text-center border border-white/5">
        <div class="text-2xl mb-2">{{ step.icon }}</div>
        <div class="font-mono text-xs text-brand-ai uppercase tracking-wider mb-1">{{ step.label }}</div>
        <div class="text-brand-muted text-xs leading-relaxed">{{ step.desc }}</div>
      </div>
    </div>

    <!-- CTA -->
    <div class="flex flex-wrap gap-3 items-center">
      <a
        href="https://teachablemachine.withgoogle.com/train/image"
        target="_blank"
        class="pill-btn bg-brand-ai text-brand-bg hover:brightness-110 inline-flex items-center gap-2"
        @click="$emit('completed')"
      >
        🚀 Open Teachable Machine
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
        </svg>
      </a>
      <button
        class="pill-btn border border-white/15 text-brand-muted hover:text-white hover:border-white/30"
        @click="showTip = !showTip"
      >
        💡 Teaching tip
      </button>
    </div>

    <!-- Teaching tip -->
    <div v-if="showTip" class="teach-box mt-4">
      <strong class="text-brand-ai">Demo script:</strong> Ask students to train two classes —
      e.g. <em>"thumbs up"</em> vs <em>"thumbs down"</em>. Then ask:
      <em>"what happens if you only show 2 photos per class? What about 20?"</em>
      This naturally introduces <strong class="text-white">training data size</strong> and
      <strong class="text-white">model confidence</strong> — the same concepts we explore next.
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineEmits(['completed'])

const showTip = ref(false)
const howItWorks = [
  { icon: '📸', label: '1. Collect', desc: 'Show the camera examples of each category you want to recognise.' },
  { icon: '🧠', label: '2. Train',  desc: 'The model learns patterns from your examples — no code needed.' },
  { icon: '🎯', label: '3. Predict', desc: 'Point the camera at something new — see the confidence % live.' },
]
</script>
