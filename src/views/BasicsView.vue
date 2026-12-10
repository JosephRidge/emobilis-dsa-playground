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
      <template v-for="l in lessons" :key="l.number">
      <div
        v-if="!l.to"
        class="flex flex-col md:flex-row gap-5 rounded-2xl border-2 border-dashed border-gray-300 p-6"
      >
        <div class="flex-shrink-0 w-16 h-16 rounded-full bg-gray-200 text-gray-500 text-2xl font-black flex items-center justify-center">
          {{ l.number }}
        </div>
        <div class="flex-1">
          <p class="text-xs text-gray-500 font-semibold tracking-wider">LESSON {{ l.number }} · COMING SOON</p>
          <h3 class="text-2xl font-black text-gray-500">{{ l.title }}</h3>
          <p class="text-gray-500 mt-1">{{ l.summary }}</p>
        </div>
      </div>
      <RouterLink
        v-else
        :to="l.to"
        class="group flex flex-col md:flex-row gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm hover:border-red-400 hover:bg-red-50 hover:shadow-lg transition-all"
      >
        <div
          class="flex-shrink-0 w-16 h-16 rounded-full bg-red-600 text-white text-2xl font-black flex items-center justify-center"
        >
          {{ l.number }}
        </div>
        <div class="flex-1">
          <p class="text-xs text-red-600 font-semibold tracking-wider">LESSON {{ l.number }} · {{ l.duration }}</p>
          <h3 class="text-2xl font-black text-gray-900 group-hover:text-red-600 transition-colors">{{ l.title }}</h3>
          <p class="text-gray-600 mt-1">{{ l.summary }}</p>
          <div class="flex flex-wrap gap-2 mt-3">
            <span v-for="t in l.topics" :key="t" class="text-xs px-3 py-1 rounded-full bg-white border border-gray-200 text-gray-700">{{ t }}</span>
          </div>
        </div>
        <div class="self-center text-red-600 font-bold whitespace-nowrap">Start</div>
      </RouterLink>
      </template>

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
    number: 1,
    to: '/basics/python-stats',
    duration: '1 HR 50 MIN',
    title: 'Python Setup, Variables & Intro to Statistics',
    summary: 'Python: create a venv, run app.py and learn variables. Lesson: what statistics is, types of data, and the mean, median and mode of real data.',
    topics: ['Python: venv & variables', 'What is statistics?', 'Types of data', 'Mean · Median · Mode'],
  },
  {
    number: 2,
    to: '/basics/visualize-variation',
    duration: '1 HR 50 MIN',
    title: 'Seeing the Centre, Measuring the Spread',
    summary: 'Python: lists and built-in functions. Lesson: draw mean, median and mode on dot plots, spot skew, then range, IQR, variance and standard deviation with real-world use cases.',
    topics: ['Python: lists & built-ins', 'Dot plots', 'Skew', 'Range · IQR', 'Variance · SD', 'Use cases'],
  },
  {
    number: 3,
    to: '/basics/real-data',
    duration: '1 HR 50 MIN',
    title: 'MCTs and MoVs on Real Data',
    summary: 'Python: pandas and CSV files. Lesson: clean the 2019 Kenya census data, then find the centre, spread and outliers of all 47 counties, and compare regions.',
    topics: ['Python: pandas & CSV', 'Cleaning data', 'MCTs in pandas', 'IQR outliers', 'Coefficient of variation', 'groupby'],
  },
  {
    number: 4,
    to: '/basics/visualization',
    duration: '1 HR 50 MIN',
    title: 'Data Visualization: Theory and Practice',
    summary: 'Python: functions. Lesson: exploring vs explaining, planning a chart, choosing the right chart, design and colour, honest charts, and a matplotlib makeover.',
    topics: ['Python: functions', 'Planning sheet', 'Choosing a chart', 'Design & colour', 'Telling the truth', 'Makeover'],
  },
]
</script>
