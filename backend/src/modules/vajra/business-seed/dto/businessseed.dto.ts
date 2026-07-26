import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 商业种子台账 CRUD 模板 - 创建 DTO
 */
export class CreateBusinessSeedDto {
  @IsInt()
  memberId!: number;

  @IsString()
  seedName!: string;

  @IsOptional()
  @IsString()
  seedType?: string;

  @IsOptional()
  @IsString()
  amount?: string;

  @IsOptional()
  @IsString()
  expectedResult?: string;

  @IsOptional()
  @IsString()
  actualResult?: string;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsString()
  sowDate?: string;

  @IsOptional()
  @IsString()
  harvestDate?: string;

  @IsOptional()
  @IsString()
  remark?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateBusinessSeedDto {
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
export class QueryBusinessSeedDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
