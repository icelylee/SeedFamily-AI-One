import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import { ElLoading, ElMessage } from 'element-plus';
import type { LoadingInstance } from 'element-plus/es/components/loading/src/loading';
import { useUserStore } from '@/stores/user';
import router from '@/router';

/**
 * 后端统一返回结构
 */
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}

/** 全局 Loading 计数，避免并发请求闪烁 */
let loadingCount = 0;
let loadingInstance: LoadingInstance | null = null;

function showLoading(): void {
  if (loadingCount === 0) {
    loadingInstance = ElLoading.service({
      lock: true,
      text: '加载中...',
      background: 'rgba(0, 0, 0, 0.25)',
    });
  }
  loadingCount += 1;
}

function hideLoading(): void {
  loadingCount = Math.max(loadingCount - 1, 0);
  if (loadingCount === 0 && loadingInstance) {
    loadingInstance.close();
    loadingInstance = null;
  }
}

/**
 * Axios 统一封装
 * 用途：注入 Token、家庭ID、全局 Loading、错误拦截
 */
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 60000,
});

request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 导出等下载场景可跳过 Loading
    const skipLoading = Boolean((config.headers || {})['X-Skip-Loading']);
    if (!skipLoading) showLoading();

    const userStore = useUserStore();
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`;
    }
    if (userStore.familyId) {
      // 家庭数据隔离：请求头携带当前家庭
      config.headers['X-Family-Id'] = String(userStore.familyId);
    }
    return config;
  },
  (error: unknown) => {
    hideLoading();
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (response: AxiosResponse<ApiResponse | Blob>) => {
    hideLoading();

    // 文件下载返回 Blob 本体
    if (response.config.responseType === 'blob') {
      return response.data as never;
    }

    const payload = response.data as ApiResponse;
    if (payload.code !== 0) {
      ElMessage.error(payload.message || '请求失败');
      if (payload.code === 401) {
        const userStore = useUserStore();
        userStore.logout();
        void router.push('/login');
      }
      return Promise.reject(new Error(payload.message || '请求失败'));
    }
    return payload.data as never;
  },
  (error: {
    response?: { status?: number; data?: { message?: string } };
    message?: string;
    config?: { url?: string };
  }) => {
    hideLoading();
    const status = error.response?.status;
    const msg = error.response?.data?.message || error.message || '网络异常';
    const url = error.config?.url || '';
    // 登录/注册接口的 401 是账号密码错误，不是会话过期
    const isAuthApi = url.includes('/auth/login') || url.includes('/auth/register');

    if (status === 401 && !isAuthApi) {
      const userStore = useUserStore();
      userStore.logout();
      void router.push('/login');
      ElMessage.error('登录已过期，请重新登录');
    } else {
      ElMessage.error(msg);
    }
    return Promise.reject(error);
  },
);

export default request;
