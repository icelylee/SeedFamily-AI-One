import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

/**
 * AI 对话请求 DTO
 * 用途：全局对话助手发消息
 */
export class AiChatDto {
  @IsOptional()
  @IsInt()
  conversationId?: number;

  @IsString()
  @IsNotEmpty({ message: '消息不能为空' })
  message!: string;
}

/**
 * AI 生成家庭方案 DTO
 */
export class GenerateFamilyPlanDto {
  @IsOptional()
  @IsString()
  planType?: string;

  @IsOptional()
  @IsString()
  focus?: string;
}
