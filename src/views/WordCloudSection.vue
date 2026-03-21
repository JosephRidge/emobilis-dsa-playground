<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <!-- Two Column Layout -->
    <div class="flex flex-col lg:flex-row gap-8 mb-12  py-16">
      <!-- Left Side - Description -->
      <div class="lg:w-1/2 flex flex-col justify-center">
        <div class="flex items-center gap-3 mb-4">

<span class="text-red-600  text-sm tracking-wider">UNDERSTANDING WORDS</span>
        </div>
        <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
          Word Cloud & <span class="text-red-600">Frequency</span>
        </h2>

        <p class="text-xl text-gray-600 leading-relaxed mb-6">
          Turn text into data & see which words matter most.
        </p>

        <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
          <p class="text-gray-700">
            <strong class="text-red-600">The bigger the word</strong> = the more it appears. This is
            how AI learns what is important!
          </p>
        </div>
      </div>

      <!-- Right Side - Input Area -->
      <div class="lg:w-1/2 rounded-2xl shadow-xl/20 border border-gray-200 bg-gray-50 p-6">
        <p class="text-gray-600 mb-3">
          <strong class="text-red-600">Words become data.</strong> Paste any text below.
        </p>

        <!-- Text input area -->
        <textarea
          v-model="inputText"
          rows="6"
          placeholder="Paste a speech, song lyrics, article or anything you want to analyze..."
          class="w-full border border-gray-200 rounded-xl p-4 text-gray-700 resize-none bg-gray-50 focus:bg-white focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition-all"
        />

        <!-- Sample buttons -->
        <div class="my-4">
          <div class="text-xs text-gray-500 mb-2">Try a sample:</div>
          <div class="flex justify-center">
            <div class="flex flex-wrap gap-2">
              <button
              v-for="sample in samples"
              :key="sample.label"
              class="px-3 py-1.5 rounded-full bg-gray-100 border border-gray-200 text-xs text-gray-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"
              @click="inputText = sample.text"
            >
              {{ sample.label }}
            </button>
            </div>
          </div>
        </div>

        <!-- Analyze button -->
      <div class="flex justify-center">
        <button
          class="w-fit py-2 my-2 px-10 rounded-full font-bold transition-all"
          :class="
            inputText.trim()
              ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 hover:shadow-lg cursor-pointer'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          "
          :disabled="!inputText.trim()"
          @click="analyse"
        >
          Analyze Text
        </button>
      </div>
      </div>
    </div>

    <!-- Results section (only show after analysis) -->
    <div v-if="wordFreqs.length" class="space-y-8 animate-fadeIn">
      <!-- Word Cloud Canvas -->
      <div class="bg-white rounded-2xl  border border-gray-100 p-6">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-gray-800 text-lg">Word Cloud</h3>
          </div>
          <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
            {{ wordFreqs.length }} unique words
          </span>
        </div>

        <div class="bg-gray-50 rounded-xl p-4" style="min-height: 320px">
          <canvas ref="cloudCanvas" style="width: 100%; height: 300px"></canvas>
        </div>

        <p class="text-gray-500 text-xs text-center mt-4">
         <strong class="text-red-600">Bigger words</strong> appear more often in your text
        </p>
      </div>

      <!-- Top Words Chart -->
      <div class="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <h3 class="font-bold text-gray-800 text-lg">Top Words by Frequency</h3>
          </div>
          <span class="text-xs text-gray-400">Probability = how often it appears</span>
        </div>

        <div class="space-y-3">
          <div v-for="(item, i) in topWords" :key="item.word">
            <div class="flex items-center gap-3 mb-1">
              <div class="font-mono text-xs text-gray-400 w-6 text-right">{{ i + 1 }}</div>
              <div class="font-medium text-gray-700 text-sm w-28 truncate">{{ item.word }}</div>
              <div class="flex-1">
                <div class="w-full bg-gray-100 rounded-full h-8 overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500 flex items-center justify-end px-2"
                    :style="{
                      width: (item.count / topWords[0].count) * 100 + '%',
                      background: `linear-gradient(90deg, ${barColour(i)}, ${barColour(i)}cc)`,
                    }"
                  >
                    <span class="text-[10px] font-bold text-gray-900 drop-shadow">
                      {{ item.pct }}%
                    </span>
                  </div>
                </div>
              </div>
              <div class="font-mono text-xs text-gray-400 w-12 text-right">{{ item.count }}x</div>
            </div>
          </div>
        </div>

        <!-- Probability Lesson -->
        <div class="mt-6 p-4 bg-red-50 rounded-xl border border-red-100">
          <div class="flex gap-3">
            <div>
              <p class="text-sm text-gray-800 font-medium mb-1">Probability Lesson</p>
              <p class="text-xs text-gray-600">
                If "<strong class="text-red-600">{{ topWords[0]?.word }}</strong
                >" appears <strong class="text-red-600">{{ topWords[0]?.pct }}%</strong> of the
                time, that's the <strong class="text-gray-800">probability</strong> it appears if
                you pick a random word. AI language models work exactly like this — they predict the
                most probable next word!
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bridge to Next Section -->
      <!-- <div class="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 border border-red-100">
        <div class="flex items-start gap-4">
          <div class="text-3xl">🧠</div>
          <div>
            <p class="text-gray-800 font-medium mb-1">Ready for the next step?</p>
            <p class="text-sm text-gray-600">
              Now that you see how frequency = probability, let's see how a REAL AI (DeepSeek) uses
              this to generate text...
            </p>
          </div>
        </div>
      </div> -->

      <!-- Continue button -->
      <button
        class="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg"
        @click="sendToNext"
      >
        Continue to AI Chat →
      </button>
    </div>

    <!-- Empty state (before analysis) -->
    <div v-else class="text-center py-16 bg-gray-50 rounded-2xl border border-gray-100">

      <p class="text-gray-500 text-sm">Paste some text above and click "Analyze"</p>
      <p class="text-gray-400 text-xs mt-1">Try a sample to see how it works!</p>
    </div>
  </div>
</template>

<script setup>
import { ref, nextTick, computed } from 'vue'
import WordCloud from 'wordcloud'

const emit = defineEmits(['text-analysed', 'completed'])

const inputText = ref('')
const wordFreqs = ref([])
const cloudCanvas = ref(null)

// Common words to ignore
const STOP_WORDS = new Set([
  'the',
  'a',
  'an',
  'and',
  'or',
  'but',
  'in',
  'on',
  'at',
  'to',
  'for',
  'of',
  'with',
  'is',
  'it',
  'its',
  'this',
  'that',
  'was',
  'are',
  'be',
  'as',
  'by',
  'from',
  'have',
  'had',
  'has',
  'he',
  'she',
  'they',
  'we',
  'i',
  'you',
  'not',
  'will',
  'been',
  'were',
  'do',
  'did',
  'so',
  'if',
  'my',
  'me',
  'his',
  'her',
  'our',
  'their',
  'all',
  'about',
  'what',
  'which',
  'who',
  'one',
  'more',
  'no',
  'up',
  'out',
  'than',
  'into',
  'when',
  'your',
  'can',
  'could',
  'would',
  'should',
  'may',
  'might',
  'like',
  'just',
  'then',
])

// Teen-friendly samples
const samples = [
  {
    label: 'Taylor Swift',
    text: `I had the time of my life fighting dragons with you. I was screaming long live the look on your face. And I remember the night at the dance, you were wearing a dress that I swear looked like a painting. Long live the walls we crashed through, how the kingdom lights shined just for me and you. I had the time of my life with you.`,
  },
  {
    label: 'AI & Future',
    text: `Artificial intelligence is changing everything. Machine learning models learn from data to find patterns and make predictions. Deep learning uses neural networks to understand complex information. AI can now understand language, recognize images, create art, and solve problems. The future of AI depends on data, computing power, and human creativity working together.`,
  },
  {
    label: 'Gaming',
    text: `Gaming has evolved from simple arcade games to massive online worlds. Players compete in tournaments for millions of dollars. Graphics are getting more realistic every year. Virtual reality lets you step inside the game. Cloud gaming means you can play anywhere on any device. The gaming industry is now bigger than movies and music combined.`,
  },
  {
    label: 'Climate',
    text: `Climate change is the biggest challenge facing our generation. Rising temperatures are causing extreme weather events across the planet. Scientists say we need to reduce carbon emissions and switch to renewable energy. Solar and wind power are becoming cheaper than fossil fuels. Every small action helps protect our future.`,
  },
  {
    label: 'eMobilis',
    text: `full stack developer course in Kenya, python courses Nairobi, coding Schools Kenya, software development schools in Kenya, Data Science training in Kenya, Full Stack Development in Nairobi, python programming schools in Kenya, mobile programming in Nairobi, app development training in nairobi, cybersecurity courses in Kenya, machine learning, data analytics, ethical hacking, penetration testing, python programming for Data Science, python programming for web, Learn USSD development in Kenya, Full Stack Development scholarships in Nairobi, software development courses in Kenya, coding courses in Kenya, Tech Training Nairobi`,
  },
]

function tokenise(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
}

function analyse() {
  const tokens = tokenise(inputText.value)
  if (!tokens.length) return

  const counts = {}
  tokens.forEach((w) => (counts[w] = (counts[w] || 0) + 1))

  const total = tokens.length
  wordFreqs.value = Object.entries(counts)
    .map(([word, count]) => ({
      word,
      count,
      pct: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 40)

  nextTick(() => drawCloud())
  emit('text-analysed', inputText.value)
}

function drawCloud() {
  if (!cloudCanvas.value || !wordFreqs.value.length) return

  const canvas = cloudCanvas.value
  const container = canvas.parentElement

  canvas.width = container.clientWidth || 600
  canvas.height = 300

  const maxCount = wordFreqs.value[0].count
  const list = wordFreqs.value.map(({ word, count }) => [
    word,
    Math.max(16, Math.min(60, 20 + (count / maxCount) * 40)),
  ])

  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  WordCloud(canvas, {
    list,
    gridSize: 10,
    weightFactor: 1,
    fontFamily: "'Inter', 'Nunito', system-ui, sans-serif",
    color: () => {
      const colours = ['#ef4444', '#f97316', '#f59e0b', '#eab308', '#dc2626', '#ea580c']
      return colours[Math.floor(Math.random() * colours.length)]
    },
    rotateRatio: 0.2,
    backgroundColor: 'transparent',
    shape: 'circle',
    shrinkToFit: true,
  })
}

const topWords = computed(() => wordFreqs.value.slice(0, 12))

const BAR_COLOURS = [
  '#ef4444',
  '#f97316',
  '#f59e0b',
  '#eab308',
  '#dc2626',
  '#ea580c',
  '#f43f5e',
  '#ec489a',
  '#d946ef',
  '#a855f7',
  '#8b5cf6',
  '#6366f1',
]

function barColour(i) {
  return BAR_COLOURS[i % BAR_COLOURS.length]
}

function sendToNext() {
  emit('text-analysed', inputText.value)
  emit('completed')
}

window.addEventListener('resize', () => {
  if (wordFreqs.value.length) {
    nextTick(() => drawCloud())
  }
})
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.4s ease-out;
}
</style>
