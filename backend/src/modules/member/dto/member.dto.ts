import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { AgeGroup, FamilyRole } from '../../../common/enums/role.enum';

/** 新增家庭成员档案（可无登录账号） */
export class CreateMemberDto {
  @IsString()
  @IsNotEmpty()
  displayName!: string;

  @IsOptional()
  @IsEnum(AgeGroup)
  ageGroup?: AgeGroup;

  @IsOptional()
  @IsString()
  gender?: string;

  @IsOptional()
  @IsString()
  relation?: string;

  @IsOptional()
  @IsString()
  birthday?: string;
}

/** 更新成员 */
export class UpdateMemberDto {
  @IsOptional()
  @IsString()
  displayName?: string;

  @IsOptional()
  @IsEnum(AgeGroup)
  ageGroup?: AgeGroup;

  @IsOptional()
  @IsString()
  gender?: string;

  @IsOptional()
  @IsString()
  relation?: string;

  @IsOptional()
  @IsEnum(FamilyRole)
  role?: FamilyRole;
}
