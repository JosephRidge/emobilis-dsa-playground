<!-- An illustrated cover card: picture on top, red category label, meta on the right, bold title -->
<template>
  <RouterLink :to="to" class="group block">
    <div class="rounded-xl border border-gray-200 bg-white overflow-hidden transition-all group-hover:shadow-lg group-hover:-translate-y-0.5 group-hover:border-red-300">
      <img :src="img" :alt="alt || title" class="w-full aspect-[4/3] object-cover" loading="lazy" />
    </div>
    <div class="flex items-baseline justify-between gap-2 mt-3 text-sm">
      <span class="text-red-600 font-semibold">{{ label }}</span>
      <span class="text-gray-500 whitespace-nowrap">{{ meta }}</span>
    </div>
    <h3 class="text-lg font-bold text-gray-900 leading-snug mt-1 group-hover:text-red-600 transition-colors">{{ title }}</h3>
    <p v-if="summary" class="text-sm text-gray-600 mt-1">{{ summary }}</p>
    <div v-if="progress" class="mt-2">
      <div class="h-1.5 rounded-full bg-gray-200 overflow-hidden">
        <div class="h-full bg-red-600" :style="{ width: progress.pct + '%' }" />
      </div>
      <p class="text-xs text-gray-500 mt-1">{{ progress.text }}</p>
    </div>
  </RouterLink>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  to: { type: String, required: true },
  img: { type: String, required: true },
  alt: { type: String, default: '' },
  label: { type: String, required: true },
  meta: { type: String, default: '' },
  title: { type: String, required: true },
  summary: { type: String, default: '' },
  progress: { type: Object, default: null }, // { pct, text }
})
</script>
