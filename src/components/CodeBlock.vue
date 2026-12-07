<template>
  <div class="relative my-4 rounded-xl bg-gray-900 text-gray-100 shadow-md overflow-hidden">
    <div class="flex items-center justify-between px-4 py-2 bg-gray-800 text-xs text-gray-400">
      <span>{{ label }}</span>
      <button
        class="px-3 py-1 rounded-full bg-gray-700 hover:bg-red-600 hover:text-white transition-colors"
        @click="copy"
      >
        {{ copied ? 'Copied!' : 'Copy' }}
      </button>
    </div>
    <pre class="p-4 overflow-x-auto text-sm leading-relaxed"><code>{{ code }}</code></pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  code: { type: String, required: true },
  label: { type: String, default: 'python' },
})

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {
    copied.value = false
  }
}
</script>
