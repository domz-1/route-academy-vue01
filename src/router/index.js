import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/Home.vue') },
  { path: '/about', name: 'About', component: () => import('../views/About.vue') },
  { path: '/portfolio', name: 'Portfolio', component: () => import('../views/Portfolio.vue') },
   { path: '/contact', name: 'Contact', component: () => import('../views/Contact.vue') },
   { path: '/apis', name: 'Apis', component: () => import('../views/Apis.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router