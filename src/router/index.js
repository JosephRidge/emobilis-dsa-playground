import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import TeachableSection from '@/views/TeachableSection.vue'
import WordCloudSection from '@/views/WordCloudSection.vue'
import FruitRival from '@/views/FruitRival.vue'
import DataScienceTheory from '@/views/DataScienceTheory.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'data-science-theory',
      component: DataScienceTheory,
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
