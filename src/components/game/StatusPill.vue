<template>
  <span class="flex-shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap" :class="cls">{{ status }}</span>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ status: { type: String, required: true } })
const cls = computed(
  () =>
    ({
      Competent: 'bg-green-600 text-white',
      Developing: 'bg-amber-100 text-amber-800 border border-amber-300',
      'Not yet': 'bg-gray-100 text-gray-500 border border-gray-200',
    })[props.status],
)
</script>
