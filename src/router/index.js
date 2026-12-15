import { createRouter, createWebHistory } from 'vue-router'
import TeachableSection from '@/views/TeachableSection.vue'
import WordCloudSection from '@/views/WordCloudSection.vue'
import FruitRival from '@/views/FruitRival.vue'
import DataScienceTheory from '@/views/DataScienceTheory.vue'
import BasicsView from '@/views/BasicsView.vue'
import PythonStatsLesson from '@/views/PythonStatsLesson.vue'
import VisualizeVariationLesson from '@/views/VisualizeVariationLesson.vue'
import VisualizationLesson from '@/views/VisualizationLesson.vue'
import RealDataLesson from '@/views/RealDataLesson.vue'
import ProbabilityLesson from '@/views/ProbabilityLesson.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  // Jump to #section links smoothly; start new pages at the top
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      name: 'data-science-theory',
      component: DataScienceTheory,
    },
    // Basics hub + its lessons
    {
      path: '/basics',
      name: 'basics',
      component: BasicsView,
    },
    {
      path: '/basics/python-stats',
      name: 'basics-python-stats',
      component: PythonStatsLesson,
    },
    {
      path: '/basics/visualize-variation',
      name: 'basics-visualize-variation',
      component: VisualizeVariationLesson,
    },
    {
      path: '/basics/real-data',
      name: 'basics-real-data',
      component: RealDataLesson,
    },
    {
      path: '/basics/probability',
      name: 'basics-probability',
      component: ProbabilityLesson,
    },
    {
      path: '/basics/visualization',
      name: 'basics-visualization',
      component: VisualizationLesson,
    },
    {
      path: '/fruit-rival',
      name: 'fruit-rival',
      component: FruitRival,
    },
    {
      path: '/teachable-ml',
      name: 'teachable-ml',
      component: TeachableSection,
    },
    {
      path: '/word-cloud',
      name: 'word-cloud',
      component: WordCloudSection,
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

export default router
