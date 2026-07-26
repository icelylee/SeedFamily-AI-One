import { FamilyRole } from '../../common/enums/role.enum';

/**
 * JWT Payload 结构
 * 用途：登录态在网关层传递的最小用户上下文
 */
export interface JwtPayload {
  /** 用户ID */
  sub: number;
  /** 用户名 */
  username: string;
  /** 当前家庭ID（数据隔离键） */
  familyId: number | null;
  /** 当前家庭成员ID */
  memberId: number | null;
  /** 当前家庭角色 */
  role: FamilyRole | null;
}

/**
 * 登录成功返回给前端的结构
 */
export interface AuthLoginResult {
  accessToken: string;
  user: {
    id: number;
    username: string;
    nickname: string;
    familyId: number | null;
    memberId: number | null;
    role: FamilyRole | null;
  };
}
