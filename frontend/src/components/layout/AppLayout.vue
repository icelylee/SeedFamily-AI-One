<script setup lang="ts">
/**
 * 后台主布局
 * 用途：侧边导航 + 顶栏 + 内容区
 */
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAppStore } from '@/stores/app';
import { useUserStore } from '@/stores/user';
import { exportFamilyExcelApi } from '@/api/common';
import { ElMessage } from 'element-plus';

const route = useRoute();
const router = useRouter();
const appStore = useAppStore();
const userStore = useUserStore();

const activeMenu = computed(() => route.path);

const menus = [
  { path: '/dashboard', title: '家庭仪表盘', icon: 'Odometer' },
  { path: '/vajra/six-time', title: '六时书', icon: 'Notebook' },
  { path: '/vajra/four-power', title: '四力量清理', icon: 'MagicStick' },
  { path: '/vajra/seed-step', title: '种子四步骤', icon: 'Flag' },
  { path: '/vajra/knowledge', title: '知识库', icon: 'Collection' },
  { path: '/vajra/business-seed', title: '商业种子', icon: 'Coin' },
  { path: '/yoga', title: '瑜伽冥想', icon: 'Sunny' },
  { path: '/health', title: '健康管理', icon: 'FirstAidKit' },
  { path: '/ledger', title: '综合台账', icon: 'Wallet' },
  { path: '/ai', title: 'AI 助手', icon: 'ChatDotRound' },
  { path: '/family', title: '我的家庭', icon: 'HomeFilled' },
  { path: '/members', title: '家庭成员', icon: 'User' },
];

function logout(): void {
  userStore.logout();
  void router.push('/login');
}

async function handleExport(): Promise<void> {
  if (!userStore.isAdmin) {
    ElMessage.warning('仅家庭管理员可导出');
    return;
  }
  const blob = await exportFamilyExcelApi();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `seed-family-${userStore.familyId}.xlsx`;
  a.click();
  URL.revokeObjectURL(url);
}
</script>

<template>
  <el-container class="layout">
    <el-aside :width="appStore.sidebarCollapsed ? '64px' : '220px'" class="aside">
      <div class="brand">
        <span v-if="!appStore.sidebarCollapsed">SeedFamily</span>
        <span v-else>SF</span>
      </div>
      <el-menu :default-active="activeMenu" router :collapse="appStore.sidebarCollapsed">
        <el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
          <el-icon><component :is="item.icon" /></el-icon>
          <span>{{ item.title }}</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <div class="left">
          <el-button text @click="appStore.toggleSidebar">
            <el-icon><Fold /></el-icon>
          </el-button>
          <span class="title">{{ route.meta.title }}</span>
        </div>
        <div class="right">
          <el-tag size="small" type="success">
            {{ userStore.isAdmin ? '管理员' : '成员' }}
          </el-tag>
          <span class="user">{{ userStore.user?.nickname || userStore.user?.username }}</span>
          <el-button size="small" @click="handleExport">导出Excel</el-button>
          <el-button size="small" type="danger" plain @click="logout">退出</el-button>
        </div>
      </el-header>
      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}
.aside {
  background: #1f3b2c;
  color: #fff;
  transition: width 0.2s;
}
.brand {
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  color: #e8f5ee;
  letter-spacing: 0.5px;
}
.aside :deep(.el-menu) {
  border-right: none;
  background: transparent;
}
.aside :deep(.el-menu-item) {
  color: #d7e8de;
}
.aside :deep(.el-menu-item.is-active) {
  background: rgba(255, 255, 255, 0.12);
  color: #fff;
}
.header {
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #ebeef5;
}
.left,
.right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.title {
  font-weight: 600;
}
.user {
  color: #606266;
}
.main {
  padding: 16px;
}
</style>
