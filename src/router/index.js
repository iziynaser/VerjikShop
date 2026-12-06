
import { createRouter, createWebHistory } from 'vue-router'

// Authentication
import { checkAuth } from '@/utils/Auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue')
  },
  {
    path: '/aboutus',
    name: 'About',
    component: () => import('@/views/About.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue')
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('@/views/Signup.vue')
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/Cart.vue')
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue')
  },
  {
    path: '/faq',
    name: 'Faq',
    component: () => import('@/views/Faq.vue')
  },
  {
    path: '/product',
    name: 'ProductPage',
    component: () => import('@/views/ProductPage.vue')
  },
  {
    path: '/books',
    name: 'BookPage',
    component: () => import('@/views/BookPage.vue')
  },
  {
    path: '/book/:id',
    name: 'ProductBook',
    component: () => import('@/views/ProductBook.vue')
  },
  {
    path: '/laptop/:id',
    name: 'ProductLaptop',
    component: () => import('@/views/ProductLaptop.vue')
  },
  {
    path: '/mobile/:id',
    name: 'ProductMobile',
    component: () => import('@/views/ProductMobile.vue')
  },
  {
    path: '/forgotpassword',
    name: 'ForgotPassword',
    component: () => import('@/views/ForgotPassword.vue')
  },
  {
    path: '/books/:id',
    name: 'EachBookPage',
    component: () => import('@/views/EachBookPage.vue')
  },
  {
    path: '/profile',
    name: 'Profile',
    beforeEnter: checkAuth,
    component: () => import('@/views/Profile.vue')
  },
  {
    path: '/profile/favoritelist',
    name: 'FavoriteList',
    beforeEnter: checkAuth,
    component: () => import('@/views/ProfileFavoriteList.vue')
  },
  {
    path: '/profile/update-profile',
    name: 'ProfileDataForm',
    beforeEnter: checkAuth,
    component: () => import('@/views/ProfileDataForm.vue')
  },

  // Error Page - Always last
  {
    path: '/:pathMatch(.*)*',
    name: 'ErrorPage',
    component: () => import('@/views/Error.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,

  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    return { top: 0 }
  }
})

export default router
