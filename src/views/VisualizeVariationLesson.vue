<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <nav class="text-sm text-gray-500 pt-4">
      <RouterLink to="/basics" class="hover:text-red-600">Basics</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-gray-800 font-medium">Lesson 2</span>
    </nav>

    <!-- Hero -->
    <section class="py-12">
      <span class="text-red-600 text-sm tracking-wider">LESSON 2 · 1 HOUR 50 MINUTES</span>
      <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight my-4">
        Seeing the centre, <span class="text-red-600">measuring the spread</span>
      </h2>
      <p class="text-xl text-gray-600 leading-relaxed mb-6">
        20 minutes of Python (lists and built-in functions), then 1.5 hours drawing mean, median
        and mode on real data and learning why one "typical" number is never enough: range, IQR,
        variance and standard deviation.
      </p>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <a
          v-for="s in agenda"
          :key="s.id"
          :href="'#' + s.id"
          class="rounded-xl border border-gray-200 bg-gray-50 p-4 hover:border-red-400 hover:bg-red-50 transition-all"
        >
          <p class="text-xs text-red-600 font-semibold">{{ s.time }}</p>
          <p class="font-bold text-gray-800">{{ s.title }}</p>
        </a>
      </div>
    </section>

    <!-- Python segment -->
    <section id="python" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">PYTHON · 20 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Lists and <span class="text-red-600">built-in functions</span>
      </h3>
      <p class="text-gray-700 mb-4">
        Last time a list was a row of boxes. Python comes with ready-made tools, called
        <strong>built-in functions</strong>, that work on a whole list at once. No import, no
        install. They are all you need to start describing data.
      </p>
      <div class="overflow-x-auto rounded-xl border border-gray-200 mb-4">
        <table class="w-full text-sm">
          <thead class="bg-gray-100 text-gray-700">
            <tr><th class="text-left p-3">Function</th><th class="text-left p-3">What it gives you</th><th class="text-left p-3">For marks = [55, 72, 64, 90, 48]</th></tr>
          </thead>
          <tbody>
            <tr v-for="f in builtins" :key="f.fn" class="border-t border-gray-200">
              <td class="p-3 font-mono text-red-600">{{ f.fn }}</td>
              <td class="p-3 text-gray-700">{{ f.does }}</td>
              <td class="p-3 font-mono text-gray-700">{{ f.result }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-gray-600">Create <code class="bg-gray-100 px-1 rounded">lists.py</code> in your activated venv, then run it:</p>
      <CodeBlock :code="listsCode" label="lists.py" />
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-6">
        <p class="text-gray-700">
          <strong class="text-red-600">Notice:</strong> with just <code>sum</code>,
          <code>len</code>, <code>min</code>, <code>max</code> and <code>sorted</code> you can
          already calculate a mean, a median and a range. Today's lesson builds on exactly that.
        </p>
      </div>
      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200">
        <p class="font-bold text-gray-800 mb-1">Practice question (8 min)</p>
        <p class="text-gray-700">
          One week of daily high temperatures in Nairobi (°C): 24, 26, 23, 25, 27, 22, 24. Store
          them in a list. Using only built-in functions, print the hottest day, the coldest day,
          the difference between them, and the average temperature rounded to 2 decimal places.
        </p>
        <button class="mt-3 text-sm text-red-600 font-semibold" @click="showPyAnswer = !showPyAnswer">
          {{ showPyAnswer ? 'Hide answer' : 'Show answer' }}
        </button>
        <CodeBlock v-if="showPyAnswer" :code="practiceAnswer" label="answer.py" />
      </div>
    </section>

    <!-- Recap -->
    <section id="recap" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 5 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Last time: <span class="text-red-600">the centre</span></h3>
      <div class="grid md:grid-cols-3 gap-3">
        <div class="rounded-xl border-l-4 border-red-600 bg-gray-50 p-4"><p class="font-bold text-red-600">Mean</p><p class="text-sm text-gray-700">Share it equally. Pulled by outliers.</p></div>
        <div class="rounded-xl border-l-4 border-blue-600 bg-gray-50 p-4"><p class="font-bold text-blue-600">Median</p><p class="text-sm text-gray-700">The middle of the line. Ignores outliers.</p></div>
        <div class="rounded-xl border-l-4 border-green-600 bg-gray-50 p-4"><p class="font-bold text-green-600">Mode</p><p class="text-sm text-gray-700">The most popular. Works for categories.</p></div>
      </div>
      <p class="text-gray-700 mt-4">Today we stop calculating them in our heads and start <strong>seeing</strong> them.</p>
    </section>

    <!-- Visualizing MCTs -->
    <section id="visualize" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 25 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Visualizing <span class="text-red-600">central tendency</span>
      </h3>
      <p class="text-gray-700 mb-4">
        A <strong>dot plot</strong> puts one dot per value on a number line. Stacked dots mean the
        value repeats. Pick a dataset and watch where the three lines land.
      </p>

      <div class="flex flex-wrap gap-2 mb-4">
        <button
          v-for="(p, key) in presets"
          :key="key"
          class="px-4 py-2 rounded-full text-sm font-medium transition-all"
          :class="preset === key ? 'bg-red-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'"
          @click="preset = key"
        >
          {{ p.name }}
        </button>
      </div>

      <label class="inline-flex items-center gap-2 text-sm text-gray-700 mb-4 cursor-pointer">
        <input v-model="showCurve" type="checkbox" class="accent-red-600 w-4 h-4" />
        Show the shape line (orange)
      </label>

      <div class="rounded-2xl shadow-xl/20 border border-gray-200 bg-white p-4">
        <p class="text-sm text-gray-600 mb-1">{{ presets[preset].story }}</p>
        <p class="font-mono text-xs text-gray-500 mb-2">{{ presets[preset].values.join(', ') }}</p>
        <DotPlot :values="presets[preset].values" :show-curve="showCurve" :aria-label="presets[preset].name + ' dot plot'" />
        <div class="grid grid-cols-3 gap-3 text-center mt-2">
          <div><p class="text-xs text-gray-500">Mean</p><p class="text-xl font-black text-red-600">{{ fmt(presetStats.mean) }}</p></div>
          <div><p class="text-xs text-gray-500">Median</p><p class="text-xl font-black text-blue-600">{{ fmt(presetStats.median) }}</p></div>
          <div><p class="text-xs text-gray-500">Mode</p><p class="text-xl font-black text-green-600">{{ presetStats.modes.join(', ') || 'none' }}</p></div>
        </div>
        <div class="bg-red-50 border-l-4 border-red-500 p-3 rounded-r-xl mt-4">
          <p class="text-gray-700 text-sm"><strong class="text-red-600">What to notice:</strong> {{ presets[preset].lesson }}</p>
        </div>
      </div>

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800">Reading the shape line</p>
        <p class="text-gray-700 text-sm">
          The orange line is a smoothed outline of the dots, called a <strong>density curve</strong>.
          The hump shows where most values sit. A long, low side is the <strong>tail</strong>, and
          the tail tells you which way the data is skewed. It is the same idea as drawing a line
          over the top of a histogram's bars.
        </p>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-3">The skew rule (memorise this)</h4>
      <div class="grid md:grid-cols-3 gap-3">
        <div class="rounded-xl bg-gray-900 text-white p-4">
          <p class="font-bold text-red-400">Symmetric</p>
          <p class="text-sm">mean ≈ median ≈ mode</p>
          <p class="text-xs text-gray-400 mt-1">Heights, most exam marks</p>
        </div>
        <div class="rounded-xl bg-gray-900 text-white p-4">
          <p class="font-bold text-red-400">Right-skewed (long tail right)</p>
          <p class="text-sm">mode &lt; median &lt; mean</p>
          <p class="text-xs text-gray-400 mt-1">Salaries, rent, M-Pesa transaction sizes</p>
        </div>
        <div class="rounded-xl bg-gray-900 text-white p-4">
          <p class="font-bold text-red-400">Left-skewed (long tail left)</p>
          <p class="text-sm">mean &lt; median &lt; mode</p>
          <p class="text-xs text-gray-400 mt-1">Marks on an easy quiz</p>
        </div>
      </div>
      <p class="text-gray-600 mt-3 text-sm">The mean always gets dragged towards the tail. The median stays put.</p>

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Draw it in Python (matplotlib)</h4>
      <p class="text-gray-600">Inside your activated venv, install once: <code class="bg-gray-100 px-1 rounded">pip install matplotlib</code></p>
      <CodeBlock :code="histCode" label="visualize.py" />
    </section>

    <!-- Why centre not enough -->
    <section id="why" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 5 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Same average, <span class="text-red-600">different story</span>
      </h3>
      <p class="text-gray-700 mb-4">
        Two classes sat the same test. Both have a mean of <strong>60</strong> and a median of
        <strong>60</strong>. Are they the same class?
      </p>
      <div class="grid md:grid-cols-2 gap-4">
        <div class="rounded-2xl border border-gray-200 bg-white p-4">
          <p class="font-bold text-gray-800">Class A: 55, 58, 60, 60, 62, 65</p>
          <DotPlot :values="classA" :show-curve="showCurve" :domain="[10, 110]" show-sd aria-label="Class A marks" />
          <p class="text-sm text-gray-600">SD ≈ {{ fmt(statsA.sd) }}. Everyone is close to 60. One lesson plan fits all.</p>
        </div>
        <div class="rounded-2xl border border-gray-200 bg-white p-4">
          <p class="font-bold text-gray-800">Class B: 20, 35, 60, 60, 85, 100</p>
          <DotPlot :values="classB" :show-curve="showCurve" :domain="[10, 110]" show-sd aria-label="Class B marks" />
          <p class="text-sm text-gray-600">SD ≈ {{ fmt(statsB.sd) }}. Some are struggling, some are flying. They need different support.</p>
        </div>
      </div>
      <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mt-4">
        <p class="text-gray-700">
          Central tendency tells you <strong>where</strong> the data sits. Measures of variation
          tell you <strong class="text-red-600">how spread out</strong> it is. You need both.
        </p>
      </div>
    </section>

    <!-- Measures of variation -->
    <section id="variation" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 30 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Measures of <span class="text-red-600">variation</span>
      </h3>
      <p class="text-gray-700 mb-6">
        Back to our five matatu fares (KSh): <strong>100, 80, 120, 100, 150</strong>. Mean = 110.
      </p>

      <div class="space-y-4">
        <div v-for="m in variationMeasures" :key="m.name" class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <div class="flex flex-wrap items-baseline justify-between gap-2">
            <p class="text-2xl font-black text-red-600">{{ m.name }}</p>
            <p class="text-sm italic text-gray-500">"{{ m.nick }}"</p>
          </div>
          <p class="text-gray-700 my-2">{{ m.how }}</p>
          <p class="font-mono text-sm bg-white rounded-lg p-3 border border-gray-200 whitespace-pre-line">{{ m.work }}</p>
          <p class="text-sm text-gray-600 mt-2"><strong>Good:</strong> {{ m.good }} <strong class="ml-2">Watch out:</strong> {{ m.bad }}</p>
        </div>
      </div>

      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800">Why square the gaps?</p>
        <p class="text-gray-700 text-sm">
          The gaps from the mean always add up to zero (−10 − 30 + 10 − 10 + 40 = 0), so we can't
          just average them. Squaring makes every gap positive. Then the square root brings us
          back to the original units (KSh), which is why SD is easier to explain than variance.
        </p>
        <p class="text-gray-700 text-sm mt-2">
          <strong>n − 1 or n?</strong> Divide by n − 1 for a sample (what pandas and
          <code>statistics.stdev</code> do), by n for a whole population
          (<code>statistics.pstdev</code>). For the fares, population SD ≈ 23.66.
        </p>
      </div>

      <!-- Playground -->
      <div class="rounded-2xl shadow-xl/20 border border-gray-200 bg-white p-6 mt-8">
        <p class="font-bold text-gray-800 mb-1">Spread playground</p>
        <p class="text-sm text-gray-600 mb-3">Type numbers (commas or spaces). Add an outlier and see which measures jump.</p>
        <input
          v-model="playInput"
          class="w-full rounded-xl border border-gray-300 px-4 py-3 font-mono focus:outline-none focus:border-red-500"
        />
        <div class="flex flex-wrap gap-2 mt-3">
          <button class="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200" @click="playInput = '100, 80, 120, 100, 150'">Fares</button>
          <button class="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200" @click="playInput += ', 600'">+ Add outlier (600)</button>
          <button class="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200" @click="playInput = '9, 10, 10, 11, 10'">Route A waits</button>
          <button class="px-3 py-1.5 rounded-full text-sm bg-gray-100 hover:bg-gray-200" @click="playInput = '2, 18, 5, 20, 5'">Route B waits</button>
        </div>
        <template v-if="playStats && playStats.n > 1">
          <DotPlot :values="playValues" :show-curve="showCurve" show-sd show-range show-box aria-label="Spread playground" class="mt-4" />
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center mt-2">
            <div class="bg-gray-50 rounded-xl p-3 border"><p class="text-xs text-gray-500">Range</p><p class="text-xl font-black">{{ fmt(playStats.range) }}</p></div>
            <div class="bg-gray-50 rounded-xl p-3 border"><p class="text-xs text-gray-500">IQR</p><p class="text-xl font-black">{{ fmt(playStats.iqr) }}</p></div>
            <div class="bg-gray-50 rounded-xl p-3 border"><p class="text-xs text-gray-500">Variance</p><p class="text-xl font-black">{{ fmt(playStats.variance) }}</p></div>
            <div class="bg-gray-50 rounded-xl p-3 border"><p class="text-xs text-gray-500">Std dev</p><p class="text-xl font-black text-red-600">{{ fmt(playStats.sd) }}</p></div>
          </div>
          <p class="text-xs text-gray-500 mt-2">Sample variance/SD (n − 1). Quartiles use linear interpolation, same as pandas.</p>
        </template>
        <p v-else class="text-sm text-gray-500 mt-4">Enter at least two numbers.</p>
      </div>

      <h4 class="text-xl font-bold text-gray-800 mt-8 mb-2">Do it in Python</h4>
      <CodeBlock :code="variationCode" label="variation.py" />
    </section>

    <!-- Importance & use cases -->
    <section id="usecases" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 15 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        Why spread matters: <span class="text-red-600">real-world use cases</span>
      </h3>
      <p class="text-gray-700 mb-6">
        Low variation means <strong>predictable</strong>. High variation means <strong>risk</strong>
        or <strong>opportunity</strong>. That is why businesses, farmers and banks care about it.
      </p>
      <div class="grid md:grid-cols-2 gap-4">
        <div v-for="u in useCases" :key="u.title" class="rounded-2xl border border-gray-200 bg-gray-50 p-5">
          <p class="text-lg font-bold text-gray-800">{{ u.title }}</p>
          <p class="text-gray-700 text-sm mt-1">{{ u.text }}</p>
          <p class="text-xs text-red-600 font-semibold mt-2">Measure used: {{ u.measure }}</p>
        </div>
      </div>
      <p class="text-xs text-gray-500 mt-3">Numbers in these examples are made up for teaching.</p>
    </section>

    <!-- Class activity -->
    <section id="activity" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">LESSON · 8 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Class <span class="text-red-600">activity</span></h3>
      <p class="text-gray-700 mb-4">
        Two boda boda riders recorded their daily earnings (KSh) for a week. In pairs, find each
        rider's mean, range and standard deviation in Python. Then answer: who has the more
        predictable income, and why?
      </p>
      <div class="grid md:grid-cols-2 gap-3 mb-4 font-mono text-sm">
        <div class="rounded-xl bg-gray-50 border border-gray-200 p-4">Rider A: 1000, 1100, 950, 1050, 1000, 1000, 900</div>
        <div class="rounded-xl bg-gray-50 border border-gray-200 p-4">Rider B: 400, 2000, 600, 1800, 500, 1500, 200</div>
      </div>
      <button class="text-sm text-red-600 font-semibold" @click="showActivity = !showActivity">
        {{ showActivity ? 'Hide answers' : 'Show answers' }}
      </button>
      <div v-if="showActivity" class="mt-3 space-y-3">
        <div class="overflow-x-auto rounded-xl border border-gray-200">
          <table class="w-full text-sm">
            <thead class="bg-gray-100 text-gray-700">
              <tr><th class="text-left p-3">Rider</th><th class="text-left p-3">Mean</th><th class="text-left p-3">Range</th><th class="text-left p-3">SD (sample)</th></tr>
            </thead>
            <tbody>
              <tr class="border-t border-gray-200"><td class="p-3 font-bold">A</td><td class="p-3">KSh 1,000</td><td class="p-3">KSh 200</td><td class="p-3">≈ KSh 64.55</td></tr>
              <tr class="border-t border-gray-200"><td class="p-3 font-bold">B</td><td class="p-3">KSh 1,000</td><td class="p-3">KSh 1,800</td><td class="p-3">≈ KSh 741.62</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-gray-700 text-sm">
          Both earn KSh 7,000 a week, an average of KSh 1,000 a day. Rider A is far more
          predictable: his SD is about 11 times smaller. Rider B could struggle to pay daily bills
          on a KSh 200 day, even though his average is the same.
        </p>
      </div>
    </section>

    <!-- Wrap-up -->
    <section id="wrap" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">WRAP-UP · 2 MIN</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">Exit <span class="text-red-600">questions</span></h3>
      <div class="space-y-3">
        <details v-for="q in exitQs" :key="q.q" class="rounded-xl border border-gray-200 p-4 bg-white">
          <summary class="font-semibold text-gray-800 cursor-pointer">{{ q.q }}</summary>
          <p class="text-gray-600 mt-2">{{ q.a }}</p>
        </details>
      </div>
      <div class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mt-6">
        <p class="font-bold text-gray-800">Homework</p>
        <p class="text-gray-700">
          Use the 7-day spending list from last lesson. In <code>stats.py</code>, print the range,
          IQR and standard deviation, and draw a histogram with mean and median lines. Write two
          sentences: is your spending predictable? Which day was unusual?
        </p>
      </div>
      <RouterLink
        to="/basics/python-stats"
        class="inline-block mt-6 px-6 py-3 rounded-full font-bold bg-gray-100 text-gray-700 hover:bg-gray-200"
      >
        ← Back to Lesson 1
      </RouterLink>
    </section>

    <p class="text-center text-sm text-gray-500 italic pt-6 border-t border-gray-200">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'
import DotPlot from '@/components/DotPlot.vue'
import { describe, fmt, parseNumbers } from '@/utils/stats'

const agenda = [
  { id: 'python', time: '0:00–0:20 · Python', title: 'Lists & built-in functions + practice' },
  { id: 'recap', time: '0:20–0:25', title: 'Recap: mean, median, mode' },
  { id: 'visualize', time: '0:25–0:50', title: 'Visualizing central tendency' },
  { id: 'why', time: '0:50–0:55', title: 'Same average, different story' },
  { id: 'variation', time: '0:55–1:25', title: 'Range, IQR, variance, SD' },
  { id: 'usecases', time: '1:25–1:40', title: 'Why spread matters' },
  { id: 'activity', time: '1:40–1:48', title: 'Class activity' },
  { id: 'wrap', time: '1:48–1:50', title: 'Exit questions & homework' },
]

const presets = {
  symmetric: {
    name: 'Symmetric: exam marks',
    story: 'Marks (out of 100) for nine students on a fair test.',
    values: [50, 55, 58, 60, 60, 60, 62, 65, 70],
    lesson: 'All three lines sit on top of each other. When data is balanced, any measure works.',
  },
  right: {
    name: 'Right-skewed: salaries',
    story: 'Monthly pay (KSh, thousands) for 12 staff at a small company. The boss earns 120k.',
    values: [18, 20, 20, 22, 25, 25, 25, 28, 30, 35, 45, 120],
    lesson: 'One big salary drags the mean (≈34.4k) to the right of the median (25k). Report the median.',
  },
  left: {
    name: 'Left-skewed: easy quiz',
    story: 'Scores (out of 10) on an easy quiz. Most did well; a couple struggled.',
    values: [2, 5, 7, 8, 8, 9, 9, 9, 10, 10],
    lesson: 'Low scores pull the mean (7.7) left of the median (8.5) and mode (9).',
  },
}
const showPyAnswer = ref(false)
const showActivity = ref(false)

const builtins = [
  { fn: 'len(marks)', does: 'How many values', result: '5' },
  { fn: 'sum(marks)', does: 'Total of all values', result: '329' },
  { fn: 'min(marks)', does: 'Smallest value', result: '48' },
  { fn: 'max(marks)', does: 'Largest value', result: '90' },
  { fn: 'sorted(marks)', does: 'A new list, smallest to largest', result: '[48, 55, 64, 72, 90]' },
  { fn: 'round(x, 2)', does: 'Round a number to 2 decimal places', result: 'round(65.8, 0) → 66.0' },
]

const listsCode = `marks = [55, 72, 64, 90, 48]

print("Number of students:", len(marks))
print("Total:", sum(marks))
print("Lowest:", min(marks))
print("Highest:", max(marks))
print("Sorted:", sorted(marks))

# Built-ins working together
average = sum(marks) / len(marks)
print("Average:", round(average, 2))           # 65.8
print("Range:", max(marks) - min(marks))       # 42

# Pick items by position (Python counts from 0)
ordered = sorted(marks)
print("First:", ordered[0], "Last:", ordered[-1])
print("Middle (median):", ordered[len(ordered) // 2])   # 64

# Lists can grow
marks.append(81)
print("After a new student joins:", marks, "now", len(marks), "students")`

const practiceAnswer = `temps = [24, 26, 23, 25, 27, 22, 24]

hottest = max(temps)
coldest = min(temps)
difference = hottest - coldest
average = round(sum(temps) / len(temps), 2)

print("Hottest:", hottest)        # 27
print("Coldest:", coldest)        # 22
print("Difference:", difference)  # 5
print("Average:", average)        # 24.43`

const preset = ref('right')
const showCurve = ref(true)
const presetStats = computed(() => describe(presets[preset.value].values))

const classA = [55, 58, 60, 60, 62, 65]
const classB = [20, 35, 60, 60, 85, 100]
const statsA = describe(classA)
const statsB = describe(classB)

const variationMeasures = [
  {
    name: 'Range',
    nick: 'biggest minus smallest',
    how: 'The distance from the lowest value to the highest.',
    work: '150 − 80 = KSh 70',
    good: 'Fastest to calculate and explain.',
    bad: 'Uses only two values, so one outlier wrecks it.',
  },
  {
    name: 'Interquartile range (IQR)',
    nick: 'the spread of the middle half',
    how: 'Sort the data, cut it into four equal parts. IQR = Q3 (75% mark) − Q1 (25% mark). It is the box in a box plot.',
    work: 'Sorted: 80, 100, 100, 120, 150\nQ1 = 100, Q3 = 120 → IQR = KSh 20',
    good: 'Ignores outliers, like the median.',
    bad: 'Throws away information about the extremes.',
  },
  {
    name: 'Variance',
    nick: 'average squared distance from the mean',
    how: 'Find each value\'s gap from the mean, square it, add them up, divide by n − 1.',
    work: 'Gaps: −10, −30, +10, −10, +40\nSquares: 100 + 900 + 100 + 100 + 1600 = 2800\n2800 ÷ (5 − 1) = 700 (KSh²)',
    good: 'Uses every value; the base of most machine learning maths.',
    bad: 'Units are squared (KSh²), which nobody can picture.',
  },
  {
    name: 'Standard deviation (SD)',
    nick: 'the typical distance from the mean',
    how: 'The square root of the variance. Back in the original units.',
    work: '√700 ≈ KSh 26.46\n"A typical fare is about 26 bob away from the average of 110."',
    good: 'The most used measure of spread; same units as the data.',
    bad: 'Pulled by outliers, just like the mean.',
  },
]

const playInput = ref('100, 80, 120, 100, 150')
const playValues = computed(() => parseNumbers(playInput.value))
const playStats = computed(() => describe(playValues.value))

const useCases = [
  {
    title: 'Matatu reliability',
    text: 'Route A waits: 9, 10, 10, 11, 10 min. Route B: 2, 18, 5, 20, 5 min. Both average 10 minutes, but Route B\'s SD (≈8.3 vs ≈0.7) means you could be late for class.',
    measure: 'Standard deviation',
  },
  {
    title: 'Quality control at a bakery',
    text: 'A 400 g loaf line is fine if weights stay close to 400 g. When the SD of today\'s sample grows, a machine needs adjusting before customers get light loaves.',
    measure: 'Standard deviation',
  },
  {
    title: 'Farming and rainfall',
    text: 'Two counties may get the same average rainfall, but the one with high year-to-year variation is riskier for maize. Farmers and insurers plan around the spread, not just the average.',
    measure: 'Range and SD',
  },
  {
    title: 'Investing and risk',
    text: 'A share whose price swings a lot has high volatility, which is the SD of its returns. Same average return, higher SD = higher risk.',
    measure: 'Standard deviation (volatility)',
  },
  {
    title: 'Spotting fraud and errors',
    text: 'If a customer usually sends KSh 500–2,000 and suddenly sends 150,000, that value sits far outside their normal spread. Systems flag values beyond about 3 SD, or beyond 1.5 × IQR from the box.',
    measure: 'SD and IQR (outlier rules)',
  },
  {
    title: 'Rent and salary reports',
    text: 'Rent in a Nairobi estate is skewed by a few luxury units. Reports quote the median plus the IQR to show the typical price and the middle half of the market.',
    measure: 'Median + IQR',
  },
]

const histCode = `import statistics
import matplotlib.pyplot as plt

salaries = [18, 20, 20, 22, 25, 25, 25, 28, 30, 35, 45, 120]  # KSh '000

mean = statistics.mean(salaries)
median = statistics.median(salaries)
mode = statistics.mode(salaries)

plt.hist(salaries, bins=10, color="lightgray", edgecolor="black")
plt.axvline(mean, color="red", linewidth=2, label=f"Mean = {mean:.1f}")
plt.axvline(median, color="blue", linestyle="--", linewidth=2, label=f"Median = {median}")
plt.axvline(mode, color="green", linestyle=":", linewidth=2, label=f"Mode = {mode}")
plt.title("Monthly salaries (KSh '000)")
plt.xlabel("Salary")
plt.ylabel("Number of staff")
plt.legend()
plt.show()

# Bonus: add the shape line (density curve) over the bars
# pip install seaborn
# import seaborn as sns
# sns.histplot(salaries, bins=10, kde=True)
# plt.show()`

const variationCode = `import statistics
import matplotlib.pyplot as plt

fares = [100, 80, 120, 100, 150]

data_range = max(fares) - min(fares)
variance = statistics.variance(fares)   # sample, divides by n - 1
sd = statistics.stdev(fares)            # sample standard deviation
q1, q2, q3 = statistics.quantiles(fares, n=4, method="inclusive")
iqr = q3 - q1

print("Range:", data_range)         # 70
print("Variance:", variance)        # 700
print("Std dev:", round(sd, 2))     # 26.46
print("IQR:", iqr)                  # 20.0

# A box plot shows the median, the IQR box and the range in one picture
plt.boxplot(fares, vert=False)
plt.title("Matatu fares (KSh)")
plt.show()

# Bonus with pandas (pip install pandas): one line summary
# import pandas as pd
# print(pd.Series(fares).describe())`

const exitQs = [
  { q: 'Two shops sell the same average of 50 loaves a day. Shop A\'s SD is 3, Shop B\'s is 20. Which is easier to stock for?', a: 'Shop A. Its sales are predictable; Shop B could sell 30 one day and 70 the next.' },
  { q: 'On a dot plot, the mean sits far to the right of the median. What shape is the data?', a: 'Right-skewed: a few large values form a long tail to the right.' },
  { q: 'Your data has a big outlier. Which pair should you report?', a: 'Median and IQR. Both ignore extreme values.' },
]
</script>
