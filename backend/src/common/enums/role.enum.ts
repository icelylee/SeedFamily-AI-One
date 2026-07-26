/**
 * RBAC 简易角色枚举
 * 用途：家庭创建人(admin) 与 普通家庭成员(member) 权限区分
 */
export enum FamilyRole {
  /** 家庭创建人 / 管理员：可管理成员、导出全量数据、配置提醒 */
  ADMIN = 'admin',
  /** 普通家庭成员：读写本家庭业务数据，不可删除家庭 */
  MEMBER = 'member',
}

/**
 * 年龄段枚举
 * 用途：健康管理按成人/儿童/老人区分运动建议（排除罕见病场景）
 */
export enum AgeGroup {
  CHILD = 'child',
  ADULT = 'adult',
  ELDER = 'elder',
}
