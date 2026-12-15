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
              to="/"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path === '/'
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
            Start here
            </RouterLink>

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
    <!-- Basics: stays highlighted on /basics and every lesson under it -->
            <RouterLink
              to="/basics"
              class="px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200"
              :class="$route.path.startsWith('/basics')
                ? 'bg-red-600 text-white shadow-md'
                : 'text-gray-300 hover:text-white hover:bg-gray-700'"
            >
            Learn the Basics
            </RouterLink>
          </div>
        </div>
      </nav>
    </div>
  </header>

  <main class="container mx-auto px-4 py-8">
    <RouterView />
  </main><!-- Footer -->
<footer class="border-  bg-gray-900 mt-16 pt-8 pb-6">
  <div class="max-w-6xl mx-auto px-4">
    <div class="flex flex-col md:flex-row justify-between items-center gap-4">

      <!-- Left Side - Copyright -->
      <div class="text-center md:text-left">
        <p class="text-sm text-gray-500">
          © {{ new Date().getFullYear() }} <span class="font-semibold text-gray-500">Joseph Ridge</span>. All rights reserved.
        </p>
        <p class="text-xs text-gray-400 mt-1">
          Built with ❤️ for curious minds at eMobilis Technology Training Institute
        </p>
      </div>

      <!-- Middle - Built With -->
      <div class="flex items-center gap-2">
        <span class="text-xs text-gray-400">Made with</span>
        <span class="text-red-500">❤️</span>
        <span class="text-xs text-gray-400">using</span>
        <div class="flex gap-1">
          <span class="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-900">Vue</span>
          <span class="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-900">Tailwind</span>
          <!-- <span class="text-xs px-2 py-0.5 bg-gray-100 rounded-full text-gray-600">ML</span> -->
        </div>
      </div>

      <!-- Right Side - Links -->
      <!-- <div class="flex gap-4">
        <a href="#" class="text-xs text-gray-400 hover:text-red-500 transition-colors">About</a>
        <a href="#" class="text-xs text-gray-400 hover:text-red-500 transition-colors">Demos</a>
        <a href="#" class="text-xs text-gray-400 hover:text-red-500 transition-colors">Contact</a>
      </div> -->

    </div>

    <!-- Additional Credit Line -->
    <div class="text-center mt-4 pt-4 border-t border-gray-100">
      <p class="text-xs text-gray-400">
        Machine Learning demos for the next generation of data scientists
      </p>
    </div>
  </div>
</footer>
</template>

<style scoped>
/* Optional: smooth transitions */
.router-link-active {
  background-color: rgb(220 38 38);
  color: white;
}
</style>
