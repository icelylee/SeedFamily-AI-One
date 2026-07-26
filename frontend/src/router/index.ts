import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import { getToken } from '@/utils/auth';

/**
 * 路由表
 * 用途：业务模块页面骨架 + 登录页
 */
const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/LoginView.vue'),
    meta: { public: true, title: '登录' },
  },
  {
    path: '/',
    component: () => import('@/components/layout/AppLayout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue'),
        meta: { title: '家庭仪表盘' },
      },
      {
        path: 'vajra/six-time',
        name: 'SixTime',
        component: () => import('@/views/vajra/SixTimeView.vue'),
        meta: { title: '六时书' },
      },
      {
        path: 'vajra/four-power',
        name: 'FourPower',
        component: () => import('@/views/vajra/ModuleCrudView.vue'),
        meta: { title: '四力量清理', module: 'four-power' },
      },
      {
        path: 'vajra/seed-step',
        name: 'SeedStep',
        component: () => import('@/views/vajra/ModuleCrudView.vue'),
        meta: { title: '种子四步骤', module: 'seed-step' },
      },
      {
        path: 'vajra/knowledge',
        name: 'Knowledge',
        component: () => import('@/views/vajra/ModuleCrudView.vue'),
        meta: { title: '能断金刚知识库', module: 'knowledge' },
      },
      {
        path: 'vajra/business-seed',
        name: 'BusinessSeed',
        component: () => import('@/views/vajra/ModuleCrudView.vue'),
        meta: { title: '商业种子台账', module: 'business-seed' },
      },
      {
        path: 'yoga',
        name: 'Yoga',
        component: () => import('@/views/yoga/YogaView.vue'),
        meta: { title: '瑜伽冥想打卡' },
      },
      {
        path: 'health',
        name: 'Health',
        component: () => import('@/views/health/HealthView.vue'),
        meta: { title: '健康管理' },
      },
      {
        path: 'ledger',
        name: 'Ledger',
        component: () => import('@/views/ledger/LedgerView.vue'),
        meta: { title: '综合台账' },
      },
      {
        path: 'ai',
        name: 'Ai',
        component: () => import('@/views/ai/AiView.vue'),
        meta: { title: 'AI 智慧助手' },
      },
      {
        path: 'family',
        name: 'Family',
        component: () => import('@/views/family/FamilyView.vue'),
        meta: { title: '我的家庭' },
      },
      {
        path: 'members',
        name: 'Members',
        component: () => import('@/views/member/MemberView.vue'),
        meta: { title: '家庭成员' },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

/**
 * 路由守卫
 * 用途：未登录跳转登录页；已登录访问登录页则回首页
 */
router.beforeEach((to, _from, next) => {
  const token = getToken();
  const isPublic = Boolean(to.meta.public);
  if (!isPublic && !token) {
    next({ path: '/login', query: { redirect: to.fullPath } });
    return;
  }
  if (to.path === '/login' && token) {
    next('/dashboard');
    return;
  }
  document.title = `${String(to.meta.title || 'SeedFamily')} | 种子家庭智慧管家`;
  next();
});

export default router;
