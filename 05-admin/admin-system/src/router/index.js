import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import UserView from '../views/UserView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { public: true, title: '登录' }
  },
  {
    path: '/',
    component: MainLayout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: DashboardView,
        meta: { title: '数据看板', icon: 'DataAnalysis' }
      },
      {
        path: 'users',
        name: 'Users',
        component: UserView,
        meta: { title: '用户管理', icon: 'User' }
      }
    ]
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFoundView, meta: { public: true } }
]

const router = createRouter({
  // hash 模式：刷新不会出现 404，静态托管/双击成品都能跑
  history: createWebHashHistory(),
  routes
})

// 全局前置守卫：没登录只能访问 public 页面
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('admin_token')
  if (!to.meta.public && !token) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  // 已登录还去登录页，直接送回首页
  if (to.name === 'Login' && token) {
    next({ name: 'Dashboard' })
    return
  }
  next()
})

export default router
