import request from '@/utils/request';
import type { StoredUser } from '@/utils/auth';

export interface LoginResult {
  accessToken: string;
  user: StoredUser;
}

/**
 * 认证相关 API
 */
export function loginApi(data: { username: string; password: string }) {
  return request.post<never, LoginResult>('/auth/login', data);
}

export function registerApi(data: {
  username: string;
  password: string;
  nickname?: string;
  familyName?: string;
}) {
  return request.post<never, LoginResult>('/auth/register', data);
}

export function switchFamilyApi(familyId: number) {
  return request.post<never, LoginResult>('/auth/switch-family', { familyId });
}
