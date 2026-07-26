import { defineStore } from 'pinia';
import { ref } from 'vue';

/**
 * 应用全局状态
 * 用途：侧边栏折叠、页面标题等
 */
export const useAppStore = defineStore('app', () => {
  const sidebarCollapsed = ref(false);
  const pageTitle = ref(import.meta.env.VITE_APP_TITLE || '种子家庭智慧管家');

  function toggleSidebar(): void {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  return {
    sidebarCollapsed,
    pageTitle,
    toggleSidebar,
  };
});
