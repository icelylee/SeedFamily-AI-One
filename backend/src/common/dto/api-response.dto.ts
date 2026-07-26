/**
 * 统一 API 返回结构
 * 用途：前后端约定固定字段，方便前端拦截器与错误处理
 */
export class ApiResponseDto<T = unknown> {
  /** 业务状态码：0 成功，非 0 失败 */
  code!: number;

  /** 提示信息 */
  message!: string;

  /** 业务数据 */
  data!: T;

  /** 服务端时间戳（毫秒） */
  timestamp!: number;

  static success<T>(data: T, message = 'ok'): ApiResponseDto<T> {
    return {
      code: 0,
      message,
      data,
      timestamp: Date.now(),
    };
  }

  static fail(code: number, message: string, data: unknown = null): ApiResponseDto<unknown> {
    return {
      code,
      message,
      data,
      timestamp: Date.now(),
    };
  }
}
