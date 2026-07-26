import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 人际关系记录 CRUD 模板 - 创建 DTO
 */
export class CreateRelationshipDto {
  @IsInt()
  memberId!: number;

  @IsString()
  personName!: string;

  @IsString()
  relationType!: string;

  @IsString()
  eventDate!: string;

  @IsString()
  content!: string;

  @IsOptional()
  @IsString()
  emotionTag?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateRelationshipDto {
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
export class QueryRelationshipDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
