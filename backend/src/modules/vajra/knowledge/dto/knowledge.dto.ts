import { IsInt, IsOptional, IsString } from 'class-validator';
import { PageQueryDto } from '../../../../common/dto/page-query.dto';

/**
 * 能断金刚知识库 CRUD 模板 - 创建 DTO
 */
export class CreateKnowledgeDto {
  @IsString()
  title!: string;

  @IsString()
  content!: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsOptional()
  @IsString()
  tags?: string;
}

/**
 * 更新 DTO
 * 用途：更新接口配合 ValidationPipe.skipMissingProperties 做部分更新
 */
export class UpdateKnowledgeDto {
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
export class QueryKnowledgeDto extends PageQueryDto {
  @IsOptional()
  @IsString()
  keyword?: string;
}
