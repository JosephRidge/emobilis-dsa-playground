<template>
  <div class="max-w-6xl mx-auto px-4 py-8">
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

    <section class="rounded-2xl bg-gray-900 text-white p-5 mb-8 flex flex-wrap items-center gap-x-8 gap-y-3">
      <div class="flex-1 min-w-[14rem]">
        <p class="text-xs tracking-wider text-gray-400">YOUR PROGRESS</p>
        <p class="text-xl font-black">Level {{ level.level }} · {{ level.name }}</p>
        <div class="h-2 rounded-full bg-gray-700 mt-2 overflow-hidden">
          <div class="h-full bg-red-500" :style="{ width: level.pct + '%' }" />
        </div>
        <p class="text-xs text-gray-400 mt-1">
          {{ state.xp }} XP<span v-if="level.next"> · {{ level.toNext }} XP to {{ level.next.name }}</span>
        </p>
      </div>
      <div><p class="text-xs text-gray-400">Outcomes Competent</p><p class="text-xl font-black">{{ comp.done }} / {{ comp.total }}</p></div>
      <div><p class="text-xs text-gray-400">Badges</p><p class="text-xl font-black">{{ badgeCount }} / {{ badges.length }}</p></div>
      <div><p class="text-xs text-gray-400">Streak</p><p class="text-xl font-black">{{ streak }} {{ streak === 1 ? 'day' : 'days' }}</p></div>
      <p class="w-full text-xs text-gray-400">
        Earn XP by answering questions and playing the games in each lesson. Progress is saved in this browser only.
      </p>
    </section>

    <section class="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
      <CoverCard
        v-for="l in lessons"
        :key="l.number"
        :to="l.to"
        :img="l.cover"
        :alt="`Illustration for Lesson ${l.number}`"
        :label="`Lesson ${l.number}`"
        :meta="l.duration.toLowerCase().replace('hr', 'hr').replace('min', 'min')"
        :title="l.title"
        :summary="l.summary"
        :progress="progressFor(l.number)"
      />
    </section>
    <p class="text-center text-sm text-gray-500 mt-12">More lessons coming soon.</p>

    <p class="text-center text-sm text-gray-500 italic pt-10">
      Prepared by JR (Joseph Ridge Ogada) @ eMobilis Technology Training Institute
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProgress } from '@/composables/useProgress'
import { basicsLessons } from '@/content/basicsLessons'
import CoverCard from '@/components/CoverCard.vue'

const progressStore = useProgress()
const { state, badges, progressOf } = progressStore
const game = progressStore.lessons
const level = progressStore.level
const streak = progressStore.streak
const badgeCount = computed(() => badges.filter((b) => state.badges[b.id]).length)
const comp = computed(() => progressStore.competentCount())

function progressFor(n) {
  if (!game[n]) return null
  const pr = progressOf(game[n].items)
  const c = progressStore.competentCount(n)
  return { pct: pr.pct, text: `${pr.done} of ${pr.total} challenges · ${c.done} of ${c.total} outcomes Competent` }
}

const lessons = basicsLessons
</script>
