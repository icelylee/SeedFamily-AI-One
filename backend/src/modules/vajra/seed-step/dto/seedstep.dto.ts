import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 种子四步骤规划 CRUD 模板 - 创建 DTO
 */
export class CreateSeedStepDto {
  @IsInt()
  memberId!: number;

  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  step1Intent?: string;

  @IsOptional()
  @IsString()
  step2Method?: string;

  @IsOptional()
  @IsString()
  step3Action?: string;

  @IsOptional()
  @IsString()
  step4Review?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  targetDate?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateSeedStepDto {
  @IsOptional()
  @IsInt()
  memberId?: number;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  note?: string;

  @IsOptional()
  @IsString()
  remark?: string;

  @IsOptional()
  @IsString()
  feeling?: string;

  @IsOptional()
  @IsString()
  reviewLog?: string;
}

/**
 * 列表查询 DTO
 */
export class QuerySeedStepDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
