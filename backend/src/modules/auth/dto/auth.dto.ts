import { IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

/**
 * 注册 DTO
 * 用途：创建账号并可同时创建家庭
 */
export class RegisterDto {
  @IsString()
  @IsNotEmpty({ message: '用户名不能为空' })
  username!: string;

  @IsString()
  @MinLength(6, { message: '密码至少6位' })
  password!: string;

  @IsOptional()
  @IsString()
  nickname?: string;

  @IsOptional()
  @IsString()
  familyName?: string;
}

/**
 * 登录 DTO
 */
export class LoginDto {
  @IsString()
  @IsNotEmpty()
  username!: string;

  @IsString()
  @IsNotEmpty()
  password!: string;
}

/**
 * 切换当前家庭 DTO
 */
export class SwitchFamilyDto {
  @IsNotEmpty()
  familyId!: number;
}
