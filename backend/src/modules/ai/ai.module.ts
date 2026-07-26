import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiController } from './ai.controller';
import { AiContextService } from './ai-context.service';
import { AiConversationEntity } from './ai-conversation.entity';
import { AiDailyReviewEntity } from './ai-daily-review.entity';
import { AiFamilyPlanEntity } from './ai-family-plan.entity';
import { AiMessageEntity } from './ai-message.entity';
import { AiService } from './ai.service';
import { LlmService } from './llm.service';

/**
 * AI 核心模块
 * 用途：统一大模型调用、上下文管理、对话与方案能力
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      AiConversationEntity,
      AiMessageEntity,
      AiDailyReviewEntity,
      AiFamilyPlanEntity,
    ]),
  ],
  controllers: [AiController],
  providers: [AiService, LlmService, AiContextService],
  exports: [AiService, LlmService],
})
export class AiModule {}
