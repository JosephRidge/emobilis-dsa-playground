<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Message from './components/MessageTitle.vue'
</script>

<template>
  <header>
    <div class="wrapper">
      <Message msg="Making Data Science fun!" />

      <!-- Navigation Bar -->
      <nav class="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700 shadow-lg">
        <div class="container mx-auto px-4">
          <div class="flex flex-wrap justify-center items-center gap-1 py-3">

            <RouterLink
              to="/fruit-rival"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path === '/fruit-rival'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
            FruitRival
            </RouterLink>

            <RouterLink
              to="/teachable-ml"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path === '/teachable-ml'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
            Teachable Machine
            </RouterLink>

            <RouterLink
              to="/word-cloud"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path === '/word-cloud'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
              Word Cloud
            </RouterLink>

            <RouterLink
              to="/about"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path === '/about'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
            Chat with AI
            </RouterLink>

          </div>
        </div>
      </nav>
    </div>
  </header>

  <main class="container mx-auto px-4 py-8">
    <RouterView />
  </main>
</template>

<style scoped>
/* Optional: smooth transitions */
.router-link-active {
  background-color: rgb(220 38 38);
  color: white;
}
</style>
