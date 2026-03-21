
<template>
  <div class="greetings">
    <h1 class="bg-gray-900 w-full text-center py-1 text-xs text-white font-bold">{{ msg }}</h1>
  </div>
</template>

<script setup>
defineProps({
  msg: {
    type: String,
    required: true,
  },
})
</script>
