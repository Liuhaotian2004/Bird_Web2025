import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      children:[
        {
          path:'background',
          name:'background',
          component: () => import('../views/HomeView/Background.vue')
        },
        {
          path:'DataAnalysis',
          name:'DataAnalysis',
          component: () => import('../views/HomeView/DataAnalysis.vue')
        },
        {
          path:'DataDescribe',
          name:'DataDescribe',
          component: () => import('../views/HomeView/DataDescribe.vue')
        },
        {
          path:'ModelDescribe',
          name:'ModelDescribe',
          component: () => import('../views/HomeView/ModelDescribe.vue')
        },
      ]
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      // 音频识别
      path: '/recognition',
      name: 'AudioRecognition',
      component: () => import('@/views/AudioRecognition.vue'),
    },
    {
      // 模型分析
      path: '/analysis',
      name: 'ModelAnalysis',
      component: () => import('@/views/ModelAnalysis.vue'),
    },
    {
      // 鸟类百科
      path: '/encyclopedia',
      name: 'BirdEncyclopedia',
      component: () => import('@/views/BirdEncyclopedia.vue'),
    },
    {
      // 后台管理
      path: '/admin',
      name: 'Admin',
      component: () => import('@/views/Admin.vue'),
    },
  ],
})

export default router
