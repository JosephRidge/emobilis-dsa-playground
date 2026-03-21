<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
    <!-- Screen 1: Pattern Builder -->
    <div v-if="showBuilder">
      <div class="flex flex-col lg:flex-row gap-8 mb-12 py-16">
        <!-- Left Side - Description -->
        <div class="lg:w-1/2 flex flex-col justify-center">
          <div class="flex items-center gap-3 mb-4">
            <span class="text-red-600 text-sm tracking-wider">LEARNING PATTERNS</span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            Build Your <span class="text-red-600">Pattern</span>
          </h2>

          <p class="text-xl text-gray-600 leading-relaxed mb-6">
            Create a repeating sequence for the AI to learn
          </p>

          <div class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl">
            <p class="text-gray-700">
              The AI starts with <strong class="text-red-600">zero knowledge</strong>, it learns
              only from what gets revealed. Click fruits to build your pattern (2–6 fruits).
            </p>
          </div>
        </div>

        <!-- Right Side - Builder Area -->
        <div class="lg:w-1/2 rounded-2xl shadow-xl/20 border border-gray-200 bg-gray-50 p-6">
          <p class="text-gray-600 mb-4">
            <strong class="text-red-600">Build your sequence:</strong> Click fruits to create a
            repeating pattern
          </p>

          <!-- Fruit buttons -->
          <div class="flex justify-center gap-4 mb-6 flex-wrap">
            <button
              v-for="fruit in fruits"
              :key="fruit.key"
              class="flex flex-col items-center gap-2 px-6 py-3 rounded-xl border-2 border-gray-200 bg-white hover:border-red-400 hover:bg-red-50 transition-all min-w-[100px]"
              @click="addToPattern(fruit.key)"
            >
              <img :src="fruit.svg" :alt="fruit.label" class="w-12 h-12 object-contain" />
              <span class="font-semibold text-gray-700">{{ fruit.label }}</span>
            </button>
          </div>

          <!-- Pattern display -->
          <div class="bg-white rounded-xl p-6 mb-6 min-h-[120px] border border-gray-200">
            <div class="text-xs text-gray-500 mb-2">Your Pattern:</div>
            <div v-if="userPattern.length === 0" class="text-center text-gray-400 py-4">
              Click fruits above to build your pattern...
            </div>
            <div v-else class="flex gap-3 justify-center flex-wrap">
              <div
                v-for="(fruit, idx) in userPattern"
                :key="idx"
                class="relative w-16 h-16 rounded-xl flex items-center justify-center cursor-pointer transition-all hover:scale-105"
                :class="{
                  'bg-red-100 border-2 border-red-400': fruit === 'apple',
                  'bg-orange-100 border-2 border-orange-400': fruit === 'mango',
                  'bg-yellow-100 border-2 border-yellow-400': fruit === 'banana',
                }"
                @click="removeFromPattern(idx)"
              >
                <img :src="getFruitData(fruit).svg" :alt="fruit" class="w-10 h-10 object-contain" />
                <span
                  class="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
                  >×</span
                >
              </div>
            </div>
          </div>

          <!-- Action buttons -->
          <div class="flex justify-center gap-3">
            <button
              class="px-5 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors font-medium"
              @click="clearPattern"
            >
              Clear All
            </button>
            <button
              class="px-6 py-2 rounded-full font-bold transition-all"
              :class="
                userPattern.length >= 2
                  ? 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 hover:shadow-lg cursor-pointer'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              "
              :disabled="userPattern.length < 2"
              @click="startGame"
            >
              Play Game →
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Screen 2: Game -->
    <div v-else>
      <!-- Game Header -->
      <div class="flex flex-col lg:flex-row gap-8 mb-8">
        <div class="lg:w-2/3">
          <h2 class="text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-2">
            <span class="text-red-600">You</span> vs <span class="text-cyan-600">Machine</span>
          </h2>
          <p class="text-gray-600">
            Can you beat the AI? Watch it learn your pattern in real-time!
          </p>
        </div>
        <div class="lg:w-1/3">
          <div class="bg-gray-50 rounded-xl p-3 border border-gray-200">
            <div class="text-xs text-gray-500">Your Pattern:</div>
            <div class="text-sm text-gray-700">{{ patternPreview }}</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Sequence Panel - Full Width -->
        <div class="lg:col-span-2 bg-white rounded-2xl border border-gray-300 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-green-500"></span>
              <h3 class="font-bold text-gray-800">Revealed Sequence</h3>
            </div>
            <span class="text-xs text-gray-400">{{ totalRounds }} fruits revealed</span>
          </div>
          <div class="flex gap-3 flex-wrap min-h-[80px] items-center">
            <div
              v-for="(fruit, idx) in revealedSequence"
              :key="idx"
              class="w-14 h-14 rounded-xl flex items-center justify-center transition-all"
              :class="{
                'bg-red-100 border-2 border-red-400': fruit === 'apple',
                'bg-orange-100 border-2 border-orange-400': fruit === 'mango',
                'bg-yellow-100 border-2 border-yellow-400': fruit === 'banana',
                'ring-2 ring-green-400 ring-offset-2':
                  idx === revealedSequence.length - 1 && lastRevealedHighlight,
              }"
            >
              <img :src="getFruitData(fruit).svg" :alt="fruit" class="w-9 h-9 object-contain" />
            </div>
            <div v-if="revealedSequence.length === 0" class="text-gray-400 text-sm">
              Make your first guess to start...
            </div>
          </div>
        </div>

        <!-- AI Brain Panel -->
        <div class="bg-white rounded-2xl border border-gray-300 p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-cyan-500"></span>
              <h3 class="font-bold text-gray-800">AI Brain</h3>
            </div>
            <div class="text-xs text-gray-400">{{ totalRounds }} observations</div>
          </div>

          <div v-for="fruit in fruits" :key="fruit.key" class="flex items-center gap-3 mb-4">
            <div class="w-10 flex justify-center">
              <img :src="fruit.svg" :alt="fruit.label" class="w-7 h-7 object-contain" />
            </div>
            <div class="flex-1 h-7 bg-gray-100 rounded-full overflow-hidden">
              <div
                class="h-full rounded-full transition-all duration-500 flex items-center justify-end px-2"
                :class="{
                  'bg-gradient-to-r from-red-400 to-red-500': fruit.key === 'apple',
                  'bg-gradient-to-r from-orange-400 to-orange-500': fruit.key === 'mango',
                  'bg-gradient-to-r from-yellow-400 to-yellow-500': fruit.key === 'banana',
                }"
                :style="{ width: getProbability(fruit.key) + '%' }"
              >
                <span class="text-[10px] font-bold text-white drop-shadow">
                  {{ Math.round(getProbability(fruit.key)) }}%
                </span>
              </div>
            </div>
          </div>

          <div class="mt-4 p-4 bg-gray-50 rounded-xl text-center border border-gray-100">
            <div class="text-xs text-cyan-600 uppercase tracking-wider mb-1">
              AI's next prediction
            </div>
            <div
              class="flex items-center justify-center gap-3 font-bold text-gray-800"
              v-if="totalRounds > 0"
            >
              <img
                :src="getFruitData(aiGuess).svg"
                :alt="aiGuess"
                class="w-10 h-10 object-contain"
              />
              <span class="text-xl">{{ getFruitData(aiGuess).label }}</span>
            </div>
            <div class="text-gray-400 text-sm" v-else>Waiting for data...</div>
          </div>
        </div>

        <!-- Scores Panel -->
        <div class="bg-white rounded-2xl border border-gray-300 p-6">
          <h3 class="font-bold text-gray-800 mb-4">Scoreboard</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="text-center p-4 rounded-xl bg-yellow-100 border border-yellow-200">
              <div class="text-xs text-yellow-700 uppercase tracking-wider mb-1">You</div>
              <div class="text-4xl font-black text-yellow-600">{{ humanScore }}</div>
              <div class="text-xs text-gray-500 mt-2">
                {{ humanStreak >= 3 ? '🔥 ' + humanStreak + ' streak!' : '' }}
              </div>
            </div>
            <div class="text-center p-4 rounded-xl bg-cyan-100 border border-cyan-200">
              <div class="text-xs text-cyan-700 uppercase tracking-wider mb-1">Machine</div>
              <div class="text-4xl font-black text-cyan-600">{{ aiScore }}</div>
              <div class="text-xs text-gray-500 mt-2">
                {{ aiStreak >= 3 ? '🔥 ' + aiStreak + ' streak!' : '' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Result Banner -->
        <div
          class="lg:col-span-2 p-4 rounded-xl text-center font-semibold transition-all"
          :class="{
            'bg-green-50 border border-green-200 text-green-700': resultClass === 'correct',
            'bg-red-50 border border-red-200 text-red-700': resultClass === 'wrong',
            'bg-gray-50 border border-gray-200 text-gray-600': !resultClass,
          }"
        >
          {{ resultMessage }}
        </div>

        <!-- Guess Buttons -->
        <div class="lg:col-span-2">
          <div class="flex gap-4 justify-center flex-wrap">
            <button
              v-for="fruit in fruits"
              :key="fruit.key"
              class="flex flex-col items-center gap-3 px-10 py-5 rounded-2xl border-2 transition-all min-w-[140px]"
              :class="{
                'border-red-400 bg-white hover:bg-red-50 hover:scale-105 hover:shadow-lg':
                  fruit.key === 'apple',
                'border-orange-400 bg-white hover:bg-orange-50 hover:scale-105 hover:shadow-lg':
                  fruit.key === 'mango',
                'border-yellow-400 bg-white hover:bg-yellow-50 hover:scale-105 hover:shadow-lg':
                  fruit.key === 'banana',
              }"
              @click="guess(fruit.key)"
            >
              <img :src="fruit.svg" :alt="fruit.label" class="w-12 h-12 object-contain" />
              <span class="font-bold text-gray-800 text-lg">{{ fruit.label }}</span>
            </button>
          </div>
        </div>

        <!-- Teach Box -->
        <div
          v-if="showTeachBox"
          class="lg:col-span-2 bg-cyan-50 border border-cyan-200 rounded-xl p-4"
        >
          <div class="flex gap-3">
            <span class="text-cyan-600 text-xl"></span>
            <p class="text-sm text-gray-700" v-html="teachMessage"></p>
          </div>
        </div>

        <!-- Controls -->
        <div class="lg:col-span-2 flex gap-3 justify-center flex-wrap pt-4">
          <button
            class="px-5 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors text-sm font-medium"
            @click="goToBuilder"
          >
            Change Pattern
          </button>
          <button
            class="px-5 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors text-sm font-medium"
            @click="toggleTeach"
          >
            Explain the AI
          </button>
          <button
            class="px-5 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors text-sm font-medium"
            @click="revealPattern"
          >
            Reveal Pattern
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from 'vue'

// Import SVGs directly — Vite will resolve them
import appleSvg from '@/assets/svgs/apple.svg'
import mangoSvg from '@/assets/svgs/mango.svg'
import bananaSvg from '@/assets/svgs/banana.svg'

// Emits
const emit = defineEmits(['game-complete'])

// Fruit data with SVGs
const fruits = [
  { key: 'apple', label: 'Apple', svg: appleSvg },
  { key: 'mango', label: 'Mango', svg: mangoSvg },
  { key: 'banana', label: 'Banana', svg: bananaSvg },
]

const fruitMap = {
  apple: fruits[0],
  mango: fruits[1],
  banana: fruits[2],
}

function getFruitData(key) {
  return fruitMap[key]
}

// Builder state
const showBuilder = ref(true)
const userPattern = ref([])

// Game state
const pattern = ref([])
const patternIndex = ref(0)
const revealedSequence = ref([])
const totalRounds = ref(0)
const humanScore = ref(0)
const aiScore = ref(0)
const humanStreak = ref(0)
const aiStreak = ref(0)
const lastRevealedHighlight = ref(false)

// AI memory
const aiCounts = ref({ apple: 0, mango: 0, banana: 0 })
const aiTransitions = ref({})
const lastRevealed = ref(null)

// UI state
const resultMessage = ref('Guess the next fruit')
const resultClass = ref('')
const showTeachBox = ref(false)
const teachMessage = ref('')
const showingTeach = ref(false)

// Computed
const patternPreview = computed(() => {
  if (!pattern.value.length) return ''
  return pattern.value.map((f) => getFruitData(f).label).join(' → ') + ' → repeat'
})

const aiGuess = computed(() => {
  if (totalRounds.value === 0) return 'apple'
  const conf = getConfidences()
  return Object.keys(conf).reduce((a, b) => (conf[a] > conf[b] ? a : b))
})

function getConfidences() {
  // Use transition model if available
  if (lastRevealed.value && aiTransitions.value[lastRevealed.value]) {
    const trans = aiTransitions.value[lastRevealed.value]
    const total = fruits.reduce((s, f) => s + (trans[f.key] || 0), 0)
    if (total > 0) {
      const result = {}
      fruits.forEach((f) => {
        result[f.key] = (trans[f.key] || 0) / total
      })
      return result
    }
  }

  // Fallback: overall frequency
  const total = fruits.reduce((s, f) => s + aiCounts.value[f.key], 0)
  if (total > 0) {
    const result = {}
    fruits.forEach((f) => {
      result[f.key] = aiCounts.value[f.key] / total
    })
    return result
  }

  // Equal probability
  const equal = 1 / fruits.length
  const result = {}
  fruits.forEach((f) => {
    result[f.key] = equal
  })
  return result
}

function getProbability(fruitKey) {
  const conf = getConfidences()
  return conf[fruitKey] * 100
}

function addToPattern(fruit) {
  if (userPattern.value.length < 6) {
    userPattern.value.push(fruit)
  }
}

function removeFromPattern(index) {
  userPattern.value.splice(index, 1)
}

function clearPattern() {
  userPattern.value = []
}

function startGame() {
  if (userPattern.value.length < 2) return

  pattern.value = [...userPattern.value]
  patternIndex.value = 0
  revealedSequence.value = []
  totalRounds.value = 0
  humanScore.value = 0
  aiScore.value = 0
  humanStreak.value = 0
  aiStreak.value = 0
  aiCounts.value = { apple: 0, mango: 0, banana: 0 }
  aiTransitions.value = {}
  lastRevealed.value = null
  resultMessage.value = 'Guess the next fruit'
  resultClass.value = ''
  showTeachBox.value = false
  showingTeach.value = false

  showBuilder.value = false
}

function goToBuilder() {
  showBuilder.value = true
}

function aiLearn(fruit) {
  // Record transition
  if (lastRevealed.value) {
    if (!aiTransitions.value[lastRevealed.value]) {
      aiTransitions.value[lastRevealed.value] = { apple: 0, mango: 0, banana: 0 }
    }
    aiTransitions.value[lastRevealed.value][fruit]++
  }
  aiCounts.value[fruit]++
  lastRevealed.value = fruit
}

function guess(humanGuess) {
  const actual = pattern.value[patternIndex.value % pattern.value.length]
  const conf = getConfidences()
  const aiGuessKey = Object.keys(conf).reduce((a, b) => (conf[a] > conf[b] ? a : b))

  const humanRight = humanGuess === actual
  const aiRight = aiGuessKey === actual

  // Update scores
  if (humanRight) {
    humanScore.value++
    humanStreak.value++
  } else {
    humanStreak.value = 0
  }

  if (aiRight) {
    aiScore.value++
    aiStreak.value++
  } else {
    aiStreak.value = 0
  }

  // AI learns
  aiLearn(actual)
  totalRounds.value++
  patternIndex.value++

  // Update sequence display
  revealedSequence.value.push(actual)
  lastRevealedHighlight.value = true
  setTimeout(() => {
    lastRevealedHighlight.value = false
  }, 800)

  // Set result message
  const actualLabel = getFruitData(actual).label
  const guessLabel = getFruitData(humanGuess).label
  const aiGuessLabel = getFruitData(aiGuessKey).label

  if (humanRight && aiRight) {
    resultMessage.value = `✓ Both got it! ${actualLabel}`
    resultClass.value = 'correct'
  } else if (humanRight && !aiRight) {
    resultMessage.value = `You win! ${actualLabel} — AI guessed ${aiGuessLabel}`
    resultClass.value = 'correct'
  } else if (!humanRight && aiRight) {
    resultMessage.value = `AI wins! ${actualLabel} — You guessed ${guessLabel}`
    resultClass.value = 'wrong'
  } else {
    resultMessage.value = `✗ Both wrong! It was ${actualLabel}`
    resultClass.value = 'wrong'
  }

  // Teaching moments
  if (totalRounds.value === pattern.value.length && showingTeach.value) {
    showTeach(
      `The AI has just seen your full pattern once. The bars now reflect what it observed — not equal anymore! This is frequency learning: updating beliefs based on data.`,
    )
  }

  if (totalRounds.value === pattern.value.length * 3 && showingTeach.value) {
    showTeach(
      `After 3 full cycles, the AI is now using a transition model — it remembers what fruit came after each fruit. Watch the AI guess box — it should start getting more accurate now.`,
    )
  }

  if (totalRounds.value === pattern.value.length * 5 && showingTeach.value) {
    showTeach(
      `Five full cycles seen. The AI has converged — learned your pattern purely from data. That's machine learning in a nutshell!`,
    )
  }
}

function showTeach(message) {
  teachMessage.value = message
  showTeachBox.value = true
}

function toggleTeach() {
  showingTeach.value = !showingTeach.value
  if (!showingTeach.value) {
    showTeachBox.value = false
  } else {
    showTeach(
      `The AI starts with zero knowledge, all bars equal because it has seen nothing. Every revealed fruit updates its counts. No tricks, just data! This is how real ML models start too.`,
    )
  }
}

function revealPattern() {
  const next = pattern.value[patternIndex.value % pattern.value.length]
  const patternText = pattern.value.map((f) => getFruitData(f).label).join(' → ')
  showTeach(
    `Your pattern: ${patternText} → repeat. Next up: ${getFruitData(next).label}. Compare this to the AI Brain bars — has it figured it out yet?`,
  )
  showTeachBox.value = true
}
</script>
