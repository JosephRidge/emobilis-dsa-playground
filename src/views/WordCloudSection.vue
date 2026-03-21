<template>
  <div class="px-50">
    <div class="flex  py-10">
      <!-- First side (left half) -->
      <div class="w-1/2 p-6 flex flex-col justify-center ">
        <!-- Header with step indicator -->
        <div class="flex items-center gap-3 my-6">
          <div class="py-2">
            <h2 class="font-serif text-5xl font-black text-red-900 text-lead my-2">
              Word Cloud & Frequency
            </h2>
            <p class="text-2xl text-gray-900 my-5">
              Turn text into data, see which words matter most The
              <span class="bg-red-300 px-2 py-1"><strong class="text-brand-ai">bigger the word</strong> the more it appears.</span> This is
              how AI learns what's important!
            </p>
          </div>
        </div>

        <!-- Description -->
        <!-- <div class="bg-brand-panel2/50 rounded-xl border border-white/5 p-4">
          <p class="text-xl text-gray-500">
            <strong class="text-red-900">Words become data.</strong> Paste any text below.
          </p>
        </div> -->
      </div>

      <!-- Second side (right half) -->
      <div class="w-1/2 flex flex-col p-6">
        <p class="text-xl my-2 text-gray-600">
          <strong class="text-red-900">Words become data.</strong> Paste any text below.
        </p>
        <!-- Text input area -->
        <textarea
          v-model="inputText"
          rows="8"
          placeholder="Paste a speech, song lyrics, article,  anything you want to analyze..."
          class="w-full h-24 flex-1 border border-gray-200 rounded-xl p-4 text-gray-700 resize-none bg-gray-50 focus:bg-red-100 focus:outline-none focus:border-red-500 transition-all ease-in-out"
        />

        <!-- Sample buttons -->
        <div class="mb-6 mt-4">
          <div class="text-xs py-2">Try a sample:</div>
          <div class="flex flex-wrap items-center gap-2">
            <button
              v-for="sample in samples"
              :key="sample.label"
              class="px-3 py-1.5 rounded-full bg-gray-300 border border-white/10 text-xs text-gray-900 hover:border-white/10 hover:text-white hover:bg-red-900 transition-all"
              @click="inputText = sample.text"
            >
              {{ sample.label }}
            </button>
          </div>
        </div>

        <!-- Analyze button -->
        <div class="flex justify-center">
          <button
            class="w-fit py-2 px-6 rounded-full text-base font-bold transition-all"
            :class="
              inputText.trim()
                ? ' bg-gray-900 text-gray-50 hover:text-white hover:bg-red-900  hover:cursor-pointer hover:shadow-xl shadow-lg'
                : 'bg-gray-400 cursor-not-allowed'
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
      <div class="bg-brand-panel2 rounded-xl p-5 border border-white/10">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <!-- <span class="text-xl">☁️</span> -->
            <h3 class="font-bold text-gray-900">Word Cloud</h3>
          </div>
          <span class="text-xs text-brand-muted font-mono"
            >{{ wordFreqs.length }} unique words</span
          >
        </div>

        <div
          class="word-cloud-container"
          style="min-height: 280px; border-radius: 12px; overflow: hidden"
        >
          <canvas ref="cloudCanvas" style="width: 100%; height: 280px"></canvas>
        </div>

        <p class="text-brand-muted text-xs text-center mt-3">
          <strong class="text-brand-ai">Bigger words</strong> appear more often in your text
        </p>
      </div>

      <!-- Top Words Chart -->
      <div class="bg-brand-panel2 rounded-xl p-5 border border-white/10">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <span class="text-xl"></span>
            <h3 class="font-bold text-gray-900">Top Words in text</h3>
          </div>
          <span class="text-xs text-brand-muted font-mono">Probability = how often it appears</span>
        </div>

        <div class="space-y-3">
          <div v-for="(item, i) in topWords" :key="item.word" class="group">
            <div class="flex items-center gap-3 mb-1">
              <div class="font-mono text-xs text-gray-900 w-6 text-right">{{ i + 1 }}</div>
              <div class="font-mono text-sm text-gray-900 font-medium w-28 truncate">
                {{ item.word }}
              </div>
              <div class="flex-1">
                <div class="w-full bg-white/10 rounded-full h-7 overflow-hidden">
                  <div
                    class="h-full rounded-full transition-all duration-500 flex items-center justify-end px-2"
                    :style="{
                      width: (item.count / topWords[0].count) * 100 + '%',
                      background: `linear-gradient(90deg, ${barColour(i)}, ${barColour(i)}dd)`,
                    }"
                  >
                    <span class="text-[10px] font-bold text-brand-bg drop-shadow">
                      {{ item.pct }}%
                    </span>
                  </div>
                </div>
              </div>
              <div class="font-mono text-xs text-brand-muted w-12 text-right">
                {{ item.count }}x
              </div>
            </div>
          </div>
        </div>

        <div class="mt-4 p-3 bg-brand-ai/10 rounded-lg border border-brand-ai/20">
          <p class="text-xs text-brand-muted">
            <strong class="text-brand-ai">Probability lesson:</strong> If "{{ topWords[0]?.word }}"
            appears {{ topWords[0]?.pct }}% of the time, that's the
            <strong class="text-gray-900">probability</strong> it appears if you pick a random word.
            AI language models work exactly like this they predict the most probable next word!
          </p>
        </div>
      </div>

      <!-- Bridge to next section -->
      <div
        class="bg-gradient-to-r from-brand-ai/20 to-purple-500/20 rounded-xl p-4 border border-brand-ai/30"
      >
        <div class="flex items-start gap-3">
          <!-- <span class="text-2xl">🧠</span> -->
          <div>
            <p class="text-sm text-gray-900 font-medium mb-1">Ready for the next step?</p>
            <p class="text-xs text-brand-muted">
              Now that you see how frequency = probability, let's see how a REAL AI (Claude ai) uses
              this to generate text...
            </p>
          </div>
        </div>
      </div>

      <!-- Continue button -->
      <button
        class="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:scale-[1.02] transition-all shadow-lg"
        @click="sendToNext"
      >
        🤖 Continue to AI Chat →
      </button>
    </div>

    <!-- Empty state (before analysis) -->
    <div v-else class="text-center py-12 bg-brand-panel2/30 rounded-xl border border-white/5">
      <!-- <div class="text-5xl mb-3">📝</div> -->
      <p class="text-brand-muted text-sm">Paste some text above and click "Analyze"</p>
      <p class="text-brand-muted text-xs mt-1">Try a sample to see how it works!</p>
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

// Common words to ignore (stop words)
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

// Sample texts that teens will actually find interesting
const samples = [
  {
    label: 'Taylor Swift Lyrics',
    text: `I had the time of my life fighting dragons with you. I was screaming long live the look on your face. And I remember the night at the dance, you were wearing a dress that I swear looked like a painting. Long live the walls we crashed through, how the kingdom lights shined just for me and you. I had the time of my life with you.`,
  },
  {
    label: 'AI & the Future',
    text: `Artificial intelligence is changing everything. Machine learning models learn from data to find patterns and make predictions. Deep learning uses neural networks to understand complex information. AI can now understand language, recognize images, create art, and solve problems. The future of AI depends on data, computing power, and human creativity working together.`,
  },
  {
    label: 'Gaming & Tech',
    text: `Gaming has evolved from simple arcade games to massive online worlds. Players compete in tournaments for millions of dollars. Graphics are getting more realistic every year. Virtual reality lets you step inside the game. Cloud gaming means you can play anywhere on any device. The gaming industry is now bigger than movies and music combined.`,
  },
  {
    label: 'Climate Change',
    text: `Climate change is the biggest challenge facing our generation. Rising temperatures are causing extreme weather events across the planet. Scientists say we need to reduce carbon emissions and switch to renewable energy. Solar and wind power are becoming cheaper than fossil fuels. Every small action helps protect our future.`,
  },
  {
    label:'Who are eMobilis?',
    text:'full stack developer course in Kenya, python courses Nairobi, coding Schools Kenya, software development schools in Kenya, Data Science training in Kenya, Full Stack Development in Nairobi, python programming schools in Kenya, mobile programming in Nairobi, app development training in nairobi, cybersecurity courses in Kenya, machine learning, data analytics, ethical hacking, penetration testing, python programming for Data Science, python programming for web, Learn USSD development in Kenya, Full Stack Development scholarships in Nairobi, software development courses in Kenya, coding courses in Kenya, Tech Training Nairobi, full stack developer course in nairobi kenya, Developer Courses in Nairobi Kenya, Software Courses nairobi kenya, ICT Courses Nairobi Kenya, Website Development Course nairobi kenya, Android Development Nairobi kenya, Python Development, programming training school in Nairobi Kenya, Software Development School in Nairobi Kenya, Software courses in Nairobi Kenya'
  }
]

// Clean and tokenize text
function tokenise(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
}

// Main analysis function
function analyse() {
  const tokens = tokenise(inputText.value)
  if (!tokens.length) return

  // Count frequencies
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

  nextTick(() => {
    drawCloud()
  })

  emit('text-analysed', inputText.value)
}

// Draw word cloud on canvas
function drawCloud() {
  if (!cloudCanvas.value || !wordFreqs.value.length) return

  const canvas = cloudCanvas.value
  const container = canvas.parentElement

  // Set canvas size
  canvas.width = container.clientWidth || 600
  canvas.height = 280

  // Prepare word list with weights
  const maxCount = wordFreqs.value[0].count
  const list = wordFreqs.value.map(({ word, count }) => [
    word,
    Math.max(16, Math.min(60, 20 + (count / maxCount) * 40)),
  ])

  // Clear and draw
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  WordCloud(canvas, {
    list,
    gridSize: 10,
    weightFactor: 1,
    fontFamily: "'Nunito', 'Inter', system-ui, sans-serif",
    color: (word, weight) => {
      const colours = ['#00d9ff', '#ffd93d', '#6bffb8', '#ff9f43', '#ff6b6b', '#c084fc', '#60a5fa']
      return colours[Math.floor(Math.random() * colours.length)]
    },
    rotateRatio: 0.2,
    backgroundColor: 'transparent',
    shape: 'circle',
    shrinkToFit: true,
  })
}

// Get top 12 words for bar chart
const topWords = computed(() => wordFreqs.value.slice(0, 12))

// Bar chart colors
const BAR_COLOURS = [
  '#00d9ff',
  '#ffd93d',
  '#6bffb8',
  '#ff9f43',
  '#ff6b6b',
  '#c084fc',
  '#f472b6',
  '#34d399',
  '#fb923c',
  '#60a5fa',
  '#a78bfa',
  '#f87171',
]

function barColour(i) {
  return BAR_COLOURS[i % BAR_COLOURS.length]
}

// Send to next demo (DeepSeek)
function sendToNext() {
  emit('text-analysed', inputText.value)
  emit('completed')
}

// Watch for window resize to redraw cloud
window.addEventListener('resize', () => {
  if (wordFreqs.value.length) {
    nextTick(() => drawCloud())
  }
})
</script>

<style scoped>
/* @keyframes fadeIn {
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

.word-cloud-container {
  display: flex;
  align-items: center;
  justify-content: center;
}

.word-cloud-container canvas {
  width: 100%;
  height: auto;
  max-height: 280px;
} */
</style>
