import AlbumView from '@/views/AlbumView.vue'
import CarrinhoView from '@/views/CarrinhoView.vue'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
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
      name: 'Login',
      path: '/login',
      component: LoginView
    },
    {
      name: 'Carrinho',
      path: '/carrinho',
      component: CarrinhoView
    },
    {
      name: 'NotFound',
      path: '/:pathMatch(.*)',
      component: NotFoundView
    }
  ],
})

export default router
