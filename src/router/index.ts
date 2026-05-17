import AlbumView from '@/views/AlbumView.vue'
import HomeView from '@/views/HomeView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Home',
      path: '/',
      component: HomeView
    },
    {
      name: 'Album',
      path: '/album/:id',
      component: AlbumView
    },
    {
      name: 'NotFound',
      path: '/:pathMatch(.*)',
      component: NotFoundView
    }
  ],
})

export default router
