/**
 * 本地存储工具
 * 用途：持久化 Token 与用户信息
 */

const TOKEN_KEY = 'sf_token';
const USER_KEY = 'sf_user';

export interface StoredUser {
  id: number;
  username: string;
  nickname: string;
  familyId: number | null;
  memberId: number | null;
  role: 'admin' | 'member' | null;
}

export function getToken(): string {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getStoredUser(): StoredUser | null {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

export function setStoredUser(user: StoredUser): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearStoredUser(): void {
  localStorage.removeItem(USER_KEY);
}
