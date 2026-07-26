import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 膳食记录 CRUD 模板 - 创建 DTO
 */
export class CreateDietDto {
  @IsInt()
  memberId!: number;

  @IsString()
  recordDate!: string;

  @IsString()
  mealType!: string;

  @IsString()
  foodItems!: string;

  @IsOptional()
  @IsInt()
  calories?: number;

  @IsOptional()
  @IsInt()
  waterMl?: number;

  @IsOptional()
  @IsString()
  note?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateDietDto {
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
export class QueryDietDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
