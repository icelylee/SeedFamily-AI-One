import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { ApiResponseDto } from '../dto/api-response.dto';

/**
 * 统一响应拦截器
 * 用途：Controller 直接返回业务数据时，自动包装为 {code,message,data,timestamp}
 */
@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponseDto<T>> {
  intercept(
    _context: ExecutionContext,
    next: CallHandler<T>,
  ): Observable<ApiResponseDto<T>> {
    return next.handle().pipe(
      map((data) => {
        // 已是统一格式则透传（避免二次包装）
        if (
          data &&
          typeof data === 'object' &&
          'code' in (data as object) &&
          'timestamp' in (data as object)
        ) {
          return data as unknown as ApiResponseDto<T>;
        }
        return ApiResponseDto.success(data);
      }),
    );
  }
}
