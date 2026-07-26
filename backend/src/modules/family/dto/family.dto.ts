import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

/** 创建家庭 DTO */
export class CreateFamilyDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(128)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  description?: string;
}

/** 通过邀请码加入家庭 DTO */
export class JoinFamilyDto {
  @IsString()
  @IsNotEmpty()
  code!: string;

  @IsOptional()
  @IsString()
  displayName?: string;
}
