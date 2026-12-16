import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '../layout/MainLayout.vue'
import DashboardView from '../views/DashboardView.vue'
import BillsView from '../views/BillsView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  // hash 模式：地址栏带 #，但静态托管无需服务端配置，本地预览也能跑
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/dashboard' },
    {
      path: '/',
      component: MainLayout,
      children: [
        {
          path: 'dashboard',
          name: 'dashboard',
          component: DashboardView,
          meta: { title: '统计看板' },
        },
        {
          path: 'bills',
          name: 'bills',
          component: BillsView,
          meta: { title: '账单明细' },
        },
      ],
    },
    { path: '/:pathMatch(.*)*', name: 'notfound', component: NotFoundView },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · 记账本` : '记账本'
})

export default router
