<!-- Sticky bar: level, XP, this lesson's progress and competencies, streak, badges -->
<template>
  <div class="sticky top-0 z-30 -mx-4 px-4 py-2 sm:py-3 bg-white/95 backdrop-blur border-b border-gray-200">
    <div class="flex items-center gap-x-4 sm:gap-x-6">
      <div class="min-w-[10rem] flex-1">
        <div class="flex items-baseline justify-between gap-2 text-sm">
          <span class="font-black text-gray-900">Level {{ level.level }} · {{ level.name }}</span>
          <span class="text-gray-500 whitespace-nowrap">{{ state.xp }} XP</span>
        </div>
        <div class="h-2 rounded-full bg-gray-200 mt-1 overflow-hidden">
          <div class="h-full bg-red-600 transition-all duration-500" :style="{ width: level.pct + '%' }" />
        </div>
        <p v-if="level.next" class="hidden sm:block text-xs text-gray-500 mt-1">{{ level.toNext }} XP to {{ level.next.name }}</p>
      </div>

      <div class="hidden sm:block text-sm">
        <p class="text-gray-500 text-xs">Challenges</p>
        <p class="font-bold text-gray-900">{{ progress.done }} / {{ progress.total }}</p>
      </div>
      <div class="hidden sm:block text-sm">
        <p class="text-gray-500 text-xs">Competent</p>
        <p class="font-bold text-gray-900">{{ comp.done }} / {{ comp.total }}</p>
      </div>
      <div class="hidden sm:block text-sm">
        <p class="text-gray-500 text-xs">Streak</p>
        <p class="font-bold text-gray-900">{{ streak }} {{ streak === 1 ? 'day' : 'days' }}</p>
      </div>

      <button
        class="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-semibold bg-gray-900 text-white hover:bg-red-600 whitespace-nowrap"
        @click="open = !open"
      >
        {{ open ? 'Close' : 'My progress' }}
      </button>
    </div>

    <div v-if="open" class="mt-3 pb-2 max-h-[70vh] overflow-y-auto">
      <div class="flex gap-2 mb-3">
        <button
          v-for="t in ['Learning outcomes', 'Badges']"
          :key="t"
          class="px-3 py-1.5 rounded-full text-xs font-semibold"
          :class="tab === t ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700'"
          @click="tab = t"
        >
          {{ t }}
        </button>
      </div>

      <div v-if="tab === 'Learning outcomes'" class="space-y-2">
        <div v-for="o in lessonData.outcomes" :key="o.id" class="flex items-start justify-between gap-3 rounded-xl border border-gray-200 p-3">
          <p class="text-sm text-gray-800">{{ o.text }}</p>
          <StatusPill :status="p.outcomeStatus(o)" />
        </div>
      </div>

      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div
          v-for="b in shownBadges"
          :key="b.id"
          class="rounded-xl border p-3"
          :class="state.badges[b.id] ? 'border-red-300 bg-red-50' : 'border-dashed border-gray-300 bg-white'"
        >
          <p class="font-bold" :class="state.badges[b.id] ? 'text-red-600' : 'text-gray-400'">{{ b.name }}</p>
          <p class="text-xs text-gray-600">{{ b.desc }}</p>
          <p v-if="state.badges[b.id]" class="text-xs text-gray-500 mt-1">Earned {{ state.badges[b.id] }}</p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs text-gray-500">
        <span>Progress is saved in this browser on this computer only.</span>
        <button class="underline hover:text-red-600" @click="confirmReset">
          {{ resetArmed ? 'Click again to confirm reset' : 'Reset my progress' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useProgress } from '@/composables/useProgress'
import StatusPill from './StatusPill.vue'

const props = defineProps({ lesson: { type: Number, required: true } })
const p = useProgress()
const { state } = p
const level = p.level
const streak = p.streak
const open = ref(false)
const tab = ref('Learning outcomes')
const resetArmed = ref(false)

const lessonData = computed(() => p.lessons[props.lesson])
const progress = computed(() => p.progressOf(lessonData.value.items))
const comp = computed(() => p.competentCount(props.lesson))
const shownBadges = computed(() => p.badges.filter((b) => !b.lesson || b.lesson === props.lesson))

function confirmReset() {
  if (resetArmed.value) {
    p.reset()
    resetArmed.value = false
  } else {
    resetArmed.value = true
    setTimeout(() => (resetArmed.value = false), 4000)
  }
}
</script>
