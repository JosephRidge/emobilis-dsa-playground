<!-- CBC block for the top of a lesson: specific learning outcomes with live status,
     plus the core competencies and values the lesson builds. -->
<template>
  <section class="rounded-2xl border border-gray-200 bg-white p-5 mt-6">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
      <p class="font-bold text-gray-900">By the end of this lesson I can...</p>
      <p class="text-xs text-gray-500">{{ comp.done }} of {{ comp.total }} Competent</p>
    </div>
    <ul class="space-y-2">
      <li v-for="o in data.outcomes" :key="o.id" class="flex items-start justify-between gap-3">
        <span class="text-sm text-gray-800">{{ o.text.replace(/^I can /, '') }}</span>
        <StatusPill :status="p.outcomeStatus(o)" />
      </li>
    </ul>
    <p class="text-xs text-gray-500 mt-3">
      Not yet: no evidence yet. Developing: some questions or games passed. Competent: all of them
      passed without revealing the answer.
    </p>
    <div class="flex flex-wrap gap-x-6 gap-y-2 mt-4 text-xs">
      <div>
        <span class="text-gray-500">Core competencies: </span>
        <span class="text-gray-800">{{ data.core.join(', ') }}</span>
      </div>
      <div>
        <span class="text-gray-500">Values: </span>
        <span class="text-gray-800">{{ data.values.join(', ') }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useProgress } from '@/composables/useProgress'
import StatusPill from './StatusPill.vue'

const props = defineProps({ lesson: { type: Number, required: true } })
const p = useProgress()
const data = computed(() => p.lessons[props.lesson])
const comp = computed(() => p.competentCount(props.lesson))
</script>
