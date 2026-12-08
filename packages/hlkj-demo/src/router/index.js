import { createWebHistory, createRouter, createWebHashHistory } from 'vue-router'
import { nextTick } from 'vue'

import Layout from '@/layout'

export const constantRoutes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/home/home.vue'),
        name: 'Home',
        meta: { title: '首页' },
      },
    ],
  },
  {
    path: '/about',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/about/about.vue'),
        name: 'About',
        meta: { title: '关于企业' },
      },
    ],
  },
  {
    path: '/products',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/products/products.vue'),
        name: 'Products',
        meta: { title: '产品中心' },
      },
    ],
  },
  {
    path: '/contact',
    component: Layout,
    children: [
      {
        path: '',
        component: () => import('@/views/contact/contact.vue'),
        name: 'Contact',
        meta: { title: '联系我们' },
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/views/error/404'),
    hidden: true,
  },
]

export const dynamicRoutes = []

const router = createRouter({
  history: import.meta.env.VITE_APP_ENV === 'production' ? createWebHashHistory() : createWebHistory(),
  routes: constantRoutes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    return new Promise((resolve) => {
      nextTick(() => {
        resolve({ top: 0 })
      })
    })
  },
})

export default router
