<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <!-- WHAT Section - Two Column Layout -->
    <div class="flex flex-col lg:flex-row items-center gap-8 mb-12 py-12">
      <!-- Left Side - What is Data Science -->
      <div class="lg:w-1/2 flex flex-col justify-center">
        <div class="flex items-center gap-3 mb-4">
          <span class="text-red-600 text-sm tracking-wider">WHAT IS DATA SCIENCE?</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
          Data <span class="text-red-600">Science</span>
        </h2>

        <p class="text-xl text-gray-600 leading-relaxed mb-6">
          Using information to make better choices.
        </p>

        <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
          <p class="text-gray-700">
            <strong class="text-red-600">You already do it:</strong> When you notice your friend is
            always late, you tell them to meet 15 minutes early. You collected data, found a
            pattern, and made a decision.
          </p>
        </div>
        <div class="flex flex-wrap gap-3">
          <RouterLink to="/basics" class="px-6 py-3 rounded-full font-bold bg-red-600 text-white hover:bg-red-700 shadow-md">
            Start the Basics
          </RouterLink>
          <a href="#explore" class="px-6 py-3 rounded-full font-bold bg-gray-100 text-gray-800 hover:bg-gray-200">
            Explore the playground
          </a>
        </div>
      </div>

      <!-- Right Side - illustration -->
      <div class="lg:w-1/2">
        <img
          src="/illustrations/hero.svg"
          alt="A learner with a laptop under a baobab tree whose branches become a data network, beside a bar chart"
          class="w-full h-auto"
        />
      </div>
    </div>

    <!-- EXPLORE - illustrated cover cards -->
    <section id="explore" class="mb-16 scroll-mt-4">
      <div class="flex flex-wrap items-end justify-between gap-2 border-b border-gray-200 pb-3 mb-8">
        <div>
          <span class="text-red-600 text-sm tracking-wider">EXPLORE THE PLAYGROUND</span>
          <h2 class="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mt-1">
            Lessons and <span class="text-red-600">demos</span>
          </h2>
        </div>
        <RouterLink to="/basics" class="text-sm font-semibold text-red-600 hover:underline">All Basics lessons</RouterLink>
      </div>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        <CoverCard
          v-for="c in cards"
          :key="c.to"
          :to="c.to"
          :img="c.img"
          :alt="c.alt"
          :label="c.label"
          :meta="c.meta"
          :title="c.title"
        />
      </div>
    </section>
    <div>
      <!-- process -->
      <div class="flex items-center gap-3 mb-4">
        <span class="text-red-600 text-sm tracking-wider">WHAT IS THE PROCESS?</span>
      </div>
      <h2 class="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-4">
        Data <span class="text-red-600">Science</span> Process
      </h2>
      <img src="@/assets/images/dsa-process.png" alt="" class="rounded-2xl my-2" srcset="" />
    </div>

    <!-- WHY Section - Why Study Data Science -->
    <div
      class=" rounded-2xl py-6 my-16"
    >

      <div class="flex items-center justify-center  gap-4">
         <div class="items-center gap-3 mb-4">
        <span class="text-red-600 text-sm tracking-wider">WHY DATA SCIENCE?</span>   <h2 class="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-4 ">
        Data <span class="text-red-600">Science</span> Process
      </h2>
      </div>

      <img src="@/assets/images/why-dsa.png" alt="" class="rounded-2xl my-2" srcset="" />

      </div>
    </div>

    <!-- HOW Section - How to Learn -->
    <div class="flex flex-col lg:flex-row gap-8 mb-12">
      <!-- Left Side - How to Learn -->
      <div class="lg:w-1/2 flex flex-col justify-center">
        <div class="flex items-center gap-3 mb-4">
          <span class="text-red-600 text-sm tracking-wider">HOW TO LEARN DATA SCIENCE</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
          Learn by <span class="text-red-600">Doing</span>
        </h2>

        <p class="text-xl text-gray-600 leading-relaxed mb-6">
          No memorization. Just hands-on experiments.
        </p>

        <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
          <p class="text-gray-700">
            <strong class="text-red-600">Four interactive demos</strong> will show you how machines
            learn patterns, recognize images, analyze text, and generate language.
          </p>
        </div>
      </div>

      <!-- Right Side - 4 Demos List -->
      <div class="lg:w-1/2 rounded-2xl shadow-xl/20 border border-gray-200 bg-gray-50 p-6">
        <div class="text-center  my-3">
          <div
            class="w-16 h-16 mx-auto mb-3 rounded-full bg-red-100 flex items-center justify-center"
          >
            <span class="text-2xl font-bold text-red-600"><img src="@/assets/svgs/db.svg" alt=""></span>
          </div>
          <h3 class="text-xl font-bold text-gray-800">Your Data Science Journey at eMobilis </h3>
        </div>



        <!-- Main CTA Button -->
      <div class="flex justify-center">
        <a
          @click="startDemos"
          href="https://emobilis.ac.ke/courses/data-science"
          target="_blank"
          class="w-fit mt-6 px-6 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full font-bold hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg"
        >
          Starts Here
        </a>
      </div>
      </div>
    </div>

    <!-- The Bottom Line Section -->
    <div class="bg-gray-50 rounded-2xl p-6 border border-gray-200 mb-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
            <span class="text-xl font-bold text-red-600">!</span>
          </div>
          <div>
            <p class="font-bold text-gray-800">The Bottom Line</p>
            <p class="text-sm text-gray-600">
              Data science is not magic. It is pattern recognition.
            </p>
          </div>
        </div>
        <div class="text-center md:text-right">
          <p class="text-sm text-gray-700 font-medium">
            You already do it. Now learn to do it with code and AI.
          </p>
          <p class="text-xs text-gray-500 mt-1">Ready to level up?</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import CoverCard from '@/components/CoverCard.vue'
import { basicsLessons } from '@/content/basicsLessons'

const emit = defineEmits(['start'])

const cards = [
  ...basicsLessons.map((l) => ({
    to: l.to,
    img: l.cover,
    alt: `Illustration for Basics Lesson ${l.number}`,
    label: 'Basics',
    meta: `Lesson ${l.number}`,
    title: l.title,
  })),
  { to: '/fruit-rival', img: '/illustrations/fruit.svg', alt: 'Two fruits separated by a dashed decision line', label: 'Demo', meta: 'Classification', title: 'FruitRival: teach a model to tell fruits apart' },
  { to: '/teachable-ml', img: '/illustrations/teachable.svg', alt: 'A camera feeding a small neural network', label: 'Demo', meta: 'Image recognition', title: 'Teachable Machine: train a model with your camera' },
  { to: '/word-cloud', img: '/illustrations/wordcloud.svg', alt: 'A cloud of data science words of different sizes', label: 'Demo', meta: 'Text analysis', title: 'Word Cloud: find the most common words in text' },
  { to: '/about', img: '/illustrations/chat.svg', alt: 'Two chat bubbles, one white and one red', label: 'Demo', meta: 'Language models', title: 'Chat with AI: see how a language model answers' },
]

function startDemos() {
  emit('start')
}
</script>
