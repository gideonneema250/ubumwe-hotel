import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import AboutUs from '../views/AboutUs.vue'
import ContactUs from '../views/ContactUs.vue'
import Registration from '../views/Registration.vue'
import Login from '../views/Login.vue'
import AdminDashboard from '../views/AdminDashboard.vue'

const routes = [

  {
    path:'/',
    component:Home
  },

  {
    path:'/AboutUs',
    component:AboutUs
  },

  {
    path:'/ContactUs',
    component:ContactUs
  },

  {
    path:'/Registration',
    component:Registration
  },

  {
    path:'/Login',
    component:Login
  },

  {
    path:'/Admin',
    component:AdminDashboard
  }

]

const router = createRouter({
  history:createWebHistory(),
  routes
})

export default router