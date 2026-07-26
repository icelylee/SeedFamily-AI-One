import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { JwtPayload } from '../../modules/auth/auth.types';

/**
 * 家庭数据隔离守卫
 * 用途：确保请求携带有效 familyId，且与 JWT 中的家庭一致
 */
@Injectable()
export class FamilyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<{
      user: JwtPayload;
      headers: Record<string, string | undefined>;
      query: Record<string, string | undefined>;
      body: Record<string, unknown>;
    }>();

    const user = request.user;
    if (!user?.familyId) {
      throw new ForbiddenException('请先加入或创建家庭');
    }

    // 优先从 Header 读取，其次 query/body，防止越权访问其他家庭
    const headerFamily = request.headers['x-family-id'];
    const queryFamily = request.query.familyId;
    const bodyFamily =
      typeof request.body?.familyId === 'number' || typeof request.body?.familyId === 'string'
        ? String(request.body.familyId)
        : undefined;

    const incoming = headerFamily || queryFamily || bodyFamily;
    if (incoming && Number(incoming) !== Number(user.familyId)) {
      throw new ForbiddenException('禁止跨家庭访问数据');
    }

    return true;
  }
}
