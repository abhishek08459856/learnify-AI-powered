import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import Login from '../pages/Login.vue'
import { isAuthenticated } from '../store/auth.js'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('../pages/Signup.vue')
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../pages/Dashboard.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roadmap/create',
    name: 'CreateRoadmap',
    component: () => import('../pages/CreateRoadmap.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roadmap/:id',
    name: 'RoadmapDetail',
    component: () => import('../pages/RoadmapDetail.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/today',
    name: 'TodayTasks',
    component: () => import('../pages/TodayTasks.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roadmaps',
    name: 'Roadmaps',
    component: () => import('../pages/Roadmaps.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../pages/Profile.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/analytics',
    name: 'Analytics',
    component: () => import('../pages/Analytics.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const authenticated = isAuthenticated()
  
  if (to.meta.requiresAuth && !authenticated) {
    next('/login')
  } else if (authenticated && to.path === '/login') {
    next('/dashboard')
  } else {
    next()
  }
})

export default router