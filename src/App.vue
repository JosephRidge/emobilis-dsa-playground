<script setup>
import { RouterLink, RouterView } from 'vue-router'
import Message from './components/Message.vue'
</script>

<template>
  <header>
    <!-- <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" /> -->

    <div class="wrapper">
      <Message msg="Making Data Science fun!" />

      <nav class="   py-4 mb-4 flex justify-center gap-3 px-100">
        <div class="w-fit bg-gray-900  text-sm py-2 rounded-full px-1">

        <RouterLink to="/" class="hover:bg-[#B10000] transition px-4 py-2 text-white rounded-full">FruitRival</RouterLink>
        <RouterLink to="/teachable-ml" class="hover:bg-[#B10000] transition px-4 py-2 text-white  rounded-full">Teachable Machine</RouterLink>
        <RouterLink to="/word-cloud" class="hover:bg-[#B10000] transition px-4 py-2 text-white  rounded-full">Word Cloud</RouterLink>
        <RouterLink to="/about" class="hover:bg-[#B10000] transition px-4 py-2 text-white  rounded-full">Chat with an AI</RouterLink>

        </div> </nav>

    </div>
  </header>
  <RouterView />

<!-- <footer>
  <h1>Welcome All</h1>
</footer> -->
</template>
