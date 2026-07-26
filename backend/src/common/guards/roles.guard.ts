import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { FamilyRole } from '../enums/role.enum';
import { JwtPayload } from '../../modules/auth/auth.types';

/**
 * RBAC 角色守卫
 * 用途：校验当前用户在当前家庭中的角色是否满足接口要求
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<FamilyRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    // 未标注角色则放行（仅需登录）
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest<{ user: JwtPayload }>();
    const user = request.user;
    if (!user?.role || !requiredRoles.includes(user.role)) {
      throw new ForbiddenException('权限不足：需要家庭管理员权限');
    }
    return true;
  }
}
