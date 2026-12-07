<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <section class="py-12">
      <span class="text-red-600 text-sm tracking-wider">BASICS</span>
      <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight my-4">
        Data Science <span class="text-red-600">Basics</span>
      </h2>
      <p class="text-xl text-gray-600 leading-relaxed mb-6">
        Every lesson opens with 20 minutes of Python (one small concept and a practice question),
        then 1.5 hours on the topic. Take the lessons in order.
      </p>
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
        <p class="text-gray-700">
          <strong class="text-red-600">You'll need:</strong> VS Code with the Python extension
          and Python 3.10 or newer.
        </p>
      </div>
    </section>

    <section class="space-y-5">
      <RouterLink
        v-for="(l, i) in lessons"
        :key="l.to"
        :to="l.to"
        class="group flex flex-col md:flex-row gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm hover:border-red-400 hover:bg-red-50 hover:shadow-lg transition-all"
      >
        <div
          class="flex-shrink-0 w-16 h-16 rounded-full bg-red-600 text-white text-2xl font-black flex items-center justify-center"
        >
          {{ i + 1 }}
        </div>
        <div class="flex-1">
          <p class="text-xs text-red-600 font-semibold tracking-wider">LESSON {{ i + 1 }} · {{ l.duration }}</p>
          <h3 class="text-2xl font-black text-gray-900 group-hover:text-red-600 transition-colors">{{ l.title }}</h3>
          <p class="text-gray-600 mt-1">{{ l.summary }}</p>
          <div class="flex flex-wrap gap-2 mt-3">
            <span v-for="t in l.topics" :key="t" class="text-xs px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700">{{ t }}</span>
          </div>
        </div>
        <div class="self-center text-red-600 font-bold whitespace-nowrap">Start →</div>
      </RouterLink>

      <div class="rounded-2xl border-2 border-dashed border-gray-300 p-6 text-center text-gray-500">
        More lessons coming soon.
      </div>
    </section>

    <p class="text-center text-sm text-gray-500 italic pt-10">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const lessons = [
  {
    to: '/basics/python-stats',
    duration: '1 HR 50 MIN',
    title: 'Python Setup, Variables & Intro to Statistics',
    summary: 'Python: create a venv, run app.py and learn variables. Lesson: what statistics is, types of data, and the mean, median and mode of real data.',
    topics: ['Python: venv & variables', 'What is statistics?', 'Types of data', 'Mean · Median · Mode'],
  },
  {
    to: '/basics/visualize-variation',
    duration: '1 HR 50 MIN',
    title: 'Seeing the Centre, Measuring the Spread',
    summary: 'Python: lists and built-in functions. Lesson: draw mean, median and mode on dot plots, spot skew, then range, IQR, variance and standard deviation with real-world use cases.',
    topics: ['Python: lists & built-ins', 'Dot plots', 'Skew', 'Range · IQR', 'Variance · SD', 'Use cases'],
  },
]
</script>
