import { defineStore } from 'pinia';
import { computed, ref } from 'vue';
import {
  clearStoredUser,
  clearToken,
  getStoredUser,
  getToken,
  setStoredUser,
  setToken,
  type StoredUser,
} from '@/utils/auth';

/**
 * 用户状态仓库
 * 用途：登录态、家庭上下文、RBAC 角色
 */
export const useUserStore = defineStore('user', () => {
  const token = ref<string>(getToken());
  const user = ref<StoredUser | null>(getStoredUser());

  const isLogin = computed(() => Boolean(token.value));
  const familyId = computed(() => user.value?.familyId ?? null);
  const role = computed(() => user.value?.role ?? null);
  const isAdmin = computed(() => role.value === 'admin');

  function setAuth(accessToken: string, profile: StoredUser): void {
    token.value = accessToken;
    user.value = profile;
    setToken(accessToken);
    setStoredUser(profile);
  }

  function logout(): void {
    token.value = '';
    user.value = null;
    clearToken();
    clearStoredUser();
  }

  return {
    token,
    user,
    isLogin,
    familyId,
    role,
    isAdmin,
    setAuth,
    logout,
  };
});
