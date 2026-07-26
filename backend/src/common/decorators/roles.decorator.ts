import { SetMetadata } from '@nestjs/common';
import { FamilyRole } from '../enums/role.enum';

/** RBAC 角色元数据键 */
export const ROLES_KEY = 'roles';

/**
 * 角色权限装饰器
 * 用途：标注接口需要的家庭角色，配合 RolesGuard 使用
 */
export const Roles = (...roles: FamilyRole[]) => SetMetadata(ROLES_KEY, roles);
