<script setup>
defineProps({
  msg: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="greetings">
    <h1 class="bg-[#B10000] w-full text-center py-1 text-xs text-white font-bold">{{ msg }}</h1>
  </div>
</template>
