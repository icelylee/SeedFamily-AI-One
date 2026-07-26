import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 财富记账 CRUD 模板 - 创建 DTO
 */
export class CreateWealthDto {
  @IsOptional()
  @IsInt()
  memberId?: number;

  @IsString()
  recordDate!: string;

  @IsString()
  type!: string;

  @IsString()
  category!: string;

  @IsString()
  amount!: string;

  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  remark?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateWealthDto {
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
export class QueryWealthDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
