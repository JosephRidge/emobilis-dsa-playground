<!-- Shared lesson layout. Each lesson's words, code and tables live in src/content/lessonN.js -->
<template>
  <div class="max-w-5xl mx-auto px-4 py-8">
    <nav class="text-sm text-gray-500 pt-4">
      <RouterLink to="/basics" class="hover:text-red-600">Basics</RouterLink>
      <span class="mx-2">/</span>
      <span class="text-gray-800 font-medium">Lesson {{ lesson.number }}</span>
    </nav>
    <template v-if="hasGame">
      <XpBar :lesson="lesson.number" />
      <ToastStack />
    </template>

    <section class="py-12">
      <span class="text-red-600 text-sm tracking-wider">LESSON {{ lesson.number }} · {{ lesson.duration }}</span>
      <h2 class="text-4xl lg:text-5xl font-black text-gray-900 leading-tight my-4">
        {{ lesson.title }} <span class="text-red-600">{{ lesson.highlight }}</span>
      </h2>
      <p class="text-xl text-gray-600 leading-relaxed mb-6">{{ lesson.intro }}</p>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <a
          v-for="s in sections"
          :key="s.id"
          :href="'#' + s.id"
          class="rounded-xl border border-gray-200 bg-gray-50 p-4 hover:border-red-400 hover:bg-red-50 transition-all"
        >
          <p class="text-xs text-red-600 font-semibold">{{ s.time }}</p>
          <p class="font-bold text-gray-800">{{ s.title }} {{ s.highlight }}</p>
        </a>
      </div>

      <div v-if="lesson.bigIdea" class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mt-6">
        <p class="text-gray-700"><strong class="text-red-600">Big idea:</strong> {{ lesson.bigIdea }}</p>
      </div>

      <div v-if="lesson.downloads && lesson.downloads.length" class="rounded-2xl border border-gray-200 p-5 mt-6">
        <p class="font-bold text-gray-800 mb-3">Downloads</p>
        <div class="flex flex-wrap gap-2">
          <a
            v-for="d in lesson.downloads"
            :key="d.href"
            :href="d.href"
            download
            class="px-4 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-red-600 hover:text-white transition-all"
          >
            {{ d.label }}
          </a>
        </div>
        <p v-if="lesson.downloadsNote" class="text-xs text-gray-500 mt-3">{{ lesson.downloadsNote }}</p>
      </div>
      <OutcomeList v-if="hasGame" :lesson="lesson.number" />
    </section>

    <section v-for="s in sections" :id="s.id" :key="s.id" class="py-10 border-t border-gray-200">
      <span class="text-red-600 text-sm tracking-wider">{{ s.label }}</span>
      <h3 class="text-3xl font-black text-gray-900 my-3">
        {{ s.title }} <span class="text-red-600">{{ s.highlight }}</span>
      </h3>

      <template v-for="(b, i) in s.blocks" :key="i">
        <p v-if="b.type === 'p'" class="text-gray-700 mb-4">{{ b.text }}</p>

        <h4 v-else-if="b.type === 'heading'" class="text-xl font-bold text-gray-800 mt-8 mb-3">{{ b.text }}</h4>

        <ol v-else-if="b.type === 'steps'" class="space-y-3 mb-4">
          <li v-for="(st, n) in b.items" :key="st.title" class="flex gap-4">
            <span class="flex-shrink-0 w-8 h-8 rounded-full bg-red-600 text-white font-bold flex items-center justify-center">{{ n + 1 }}</span>
            <div>
              <p class="font-bold text-gray-800">{{ st.title }}</p>
              <p class="text-gray-600 text-sm">{{ st.text }}</p>
            </div>
          </li>
        </ol>

        <ul v-else-if="b.type === 'list'" class="list-disc pl-6 space-y-1 text-gray-700 mb-4">
          <li v-for="item in b.items" :key="item">{{ item }}</li>
        </ul>

        <div v-else-if="b.type === 'note'" class="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-xl mb-4">
          <p class="text-gray-700">{{ b.text }}</p>
        </div>

        <CodeBlock v-else-if="b.type === 'code'" :code="b.code" :label="b.label" />

        <div v-else-if="b.type === 'table'" class="mb-4">
          <SimpleTable :head="b.head" :rows="b.rows" />
        </div>

        <img
          v-else-if="b.type === 'image'"
          :src="b.src"
          :alt="b.alt"
          class="w-full rounded-xl border border-gray-200 mb-4"
        />

        <div v-else-if="b.type === 'task'" class="bg-gray-50 rounded-2xl p-5 border border-gray-200 mb-4">
          <p class="font-bold text-gray-800">{{ b.title }}</p>
          <p v-if="b.text" class="text-gray-700 mt-1">{{ b.text }}</p>
          <button class="mt-3 text-sm text-red-600 font-semibold" @click="toggle(s.id, i)">
            {{ isOpen(s.id, i) ? 'Hide answer' : 'Show answer' }}
          </button>
          <p v-if="isOpen(s.id, i)" class="text-gray-700 text-sm mt-2">{{ b.answer }}</p>
        </div>

        <QuizCheck v-else-if="b.type === 'check'" :id="b.id" />

        <div v-else-if="b.type === 'game'" class="mb-6">
          <component :is="gameComponents[b.name]" v-bind="b.props || {}" />
        </div>

        <div v-else-if="b.type === 'answerCode'" class="mb-4">
          <button class="text-sm text-red-600 font-semibold" @click="toggle(s.id, i)">
            {{ isOpen(s.id, i) ? 'Hide answer code' : 'Show answer code' }}
          </button>
          <CodeBlock v-if="isOpen(s.id, i)" :code="b.code" :label="b.label" />
        </div>
      </template>
    </section>

    <p v-if="lesson.source" class="text-center text-xs text-gray-500 pt-6 border-t border-gray-200">{{ lesson.source }}</p>
    <p class="text-center text-sm text-gray-500 italic pt-3">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { RouterLink } from 'vue-router'
import CodeBlock from '@/components/CodeBlock.vue'
import SimpleTable from '@/components/SimpleTable.vue'
import QuizCheck from '@/components/game/QuizCheck.vue'
import XpBar from '@/components/game/XpBar.vue'
import ToastStack from '@/components/game/ToastStack.vue'
import OutcomeList from '@/components/game/OutcomeList.vue'
import { gameComponents } from '@/components/game/gameComponents'
import { LESSONS } from '@/content/game/registry'

const props = defineProps({
  lesson: { type: Object, required: true },
  sections: { type: Array, required: true },
})
const hasGame = !!LESSONS[props.lesson.number]

const open = reactive({})
const key = (sid, i) => `${sid}-${i}`
const isOpen = (sid, i) => !!open[key(sid, i)]
const toggle = (sid, i) => (open[key(sid, i)] = !open[key(sid, i)])
</script>
