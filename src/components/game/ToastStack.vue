<!-- Small pop-up messages for XP and new badges -->
<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 pointer-events-none" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="t in toasts"
        :key="t.id"
        class="px-4 py-2 rounded-xl shadow-lg font-semibold text-sm"
        :class="{
          'bg-gray-900 text-white': t.kind === 'xp',
          'bg-red-600 text-white text-base px-5 py-3': t.kind === 'badge',
          'bg-green-600 text-white max-w-xs': t.kind === 'outcome',
        }"
      >
        {{ t.text }}
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup>
import { useProgress } from '@/composables/useProgress'
const { toasts } = useProgress()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
