<!-- Your working component -->
<template>
  <div>
    <div ref="lottieContainer" class="mx-auto" style="width: 600px; height: 600px"></div>
    <div class="flex justify-center">
      <a
        href="https://claude.ai/"
        target="_blank"
        class="block w-fit text-center px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg mb-6"
      >
        How about we chat with AI?
      </a>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import lottie from 'lottie-web'
import seekingDevelopment from '@/assets/lottie/Seekingdevelopment.json'

const lottieContainer = ref(null)

onMounted(() => {
  if (lottieContainer.value) {
    lottie.loadAnimation({
      container: lottieContainer.value,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: seekingDevelopment,
    })
  }
})
</script>
