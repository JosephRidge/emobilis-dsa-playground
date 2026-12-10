<!-- Lesson 3. To change the content, edit src/content/lesson3.js -->
<template>
  <LessonPage :lesson="lesson" :sections="sections" />
</template>

<script setup>
import LessonPage from '@/components/LessonPage.vue'
import { lesson, sections } from '@/content/lesson3'
</script>
