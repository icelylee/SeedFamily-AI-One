import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 四力量清理 CRUD 模板 - 创建 DTO
 */
export class CreateFourPowerDto {
  @IsInt()
  memberId!: number;

  @IsString()
  recordDate!: string;

  @IsOptional()
  @IsString()
  regretPower?: string;

  @IsOptional()
  @IsString()
  relyPower?: string;

  @IsOptional()
  @IsString()
  remedyPower?: string;

  @IsOptional()
  @IsString()
  resolvePower?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateFourPowerDto {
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
export class QueryFourPowerDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
