import request from '@/utils/request';

/**
 * 通用分页结果
 */
export interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 通用 CRUD API 工厂
 * 用途：业务页面快速对接后端模板接口
 */
export function createCrudApi<T, C = Partial<T>>(basePath: string) {
  return {
    list(params?: Record<string, unknown>) {
      return request.get<never, PageResult<T>>(basePath, { params });
    },
    detail(id: number) {
      return request.get<never, T>(`${basePath}/${id}`);
    },
    create(data: C) {
      return request.post<never, T>(basePath, data);
    },
    update(id: number, data: Partial<C>) {
      return request.patch<never, T>(`${basePath}/${id}`, data);
    },
    remove(id: number) {
      return request.delete<never, boolean>(`${basePath}/${id}`);
    },
  };
}

export const sixTimeApi = createCrudApi('/six-time');
export const fourPowerApi = createCrudApi('/four-power');
export const seedStepApi = createCrudApi('/seed-steps');
export const knowledgeApi = createCrudApi('/knowledge');
export const businessSeedApi = createCrudApi('/business-seeds');
export const yogaApi = createCrudApi('/yoga-checkins');
export const dietApi = createCrudApi('/diet');
export const sleepApi = createCrudApi('/sleep');
export const exerciseApi = createCrudApi('/exercise');
export const wealthApi = createCrudApi('/wealth');
export const relationshipApi = createCrudApi('/relationships');
export const parentingApi = createCrudApi('/parenting');
export const learningApi = createCrudApi('/learning');
export const reminderApi = createCrudApi('/reminders');

export function dashboardOverviewApi() {
  return request.get<
    never,
    {
      counters: Record<string, number>;
      wealthTrend: Array<{ date: string; income: number; expense: number }>;
      practicePie: Array<{ name: string; value: number }>;
    }
  >('/dashboard/overview');
}

export function membersApi() {
  return request.get<never, Array<Record<string, unknown>>>('/members');
}

export function familiesMineApi() {
  return request.get<never, Array<Record<string, unknown>>>('/families/mine');
}

export function aiChatApi(data: { conversationId?: number; message: string }) {
  return request.post<
    never,
    { conversationId: number; reply: string; model: string }
  >('/ai/chat', data);
}

export function aiGeneratePlanApi(data: { planType?: string; focus?: string }) {
  return request.post<never, Record<string, unknown>>('/ai/family-plans/generate', data);
}

export function aiDailyReviewsApi() {
  return request.get<never, Array<Record<string, unknown>>>('/ai/daily-reviews');
}

export function exportFamilyExcelApi() {
  return request.get<never, Blob>('/export/family.xlsx', {
    responseType: 'blob',
    headers: { 'X-Skip-Loading': '1' },
  });
}
