<!-- Lesson 5. To change the content, edit src/content/lesson5.js (graded questions: src/content/game/lesson5.js) -->
<template>
  <LessonPage :lesson="lesson" :sections="sections" />
</template>

<script setup>
import LessonPage from '@/components/LessonPage.vue'
import { lesson, sections } from '@/content/lesson5'
</script>
