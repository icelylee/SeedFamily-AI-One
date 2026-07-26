import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AiContextService } from './ai-context.service';
import { AiConversationEntity } from './ai-conversation.entity';
import { AiDailyReviewEntity } from './ai-daily-review.entity';
import { AiFamilyPlanEntity } from './ai-family-plan.entity';
import { AiMessageEntity } from './ai-message.entity';
import { AiChatDto, GenerateFamilyPlanDto } from './dto/ai.dto';
import { LlmService } from './llm.service';

/**
 * AI 业务服务
 * 用途：全局对话、家庭方案生成、复盘查询
 */
@Injectable()
export class AiService {
  constructor(
    @InjectRepository(AiConversationEntity)
    private readonly convRepo: Repository<AiConversationEntity>,
    @InjectRepository(AiMessageEntity)
    private readonly messageRepo: Repository<AiMessageEntity>,
    @InjectRepository(AiFamilyPlanEntity)
    private readonly planRepo: Repository<AiFamilyPlanEntity>,
    @InjectRepository(AiDailyReviewEntity)
    private readonly reviewRepo: Repository<AiDailyReviewEntity>,
    private readonly llm: LlmService,
    private readonly context: AiContextService,
  ) {}

  /**
   * 全局对话助手
   * 流程：取/建会话 -> 组装上下文 -> 调 LLM -> 落库消息
   */
  async chat(familyId: number, userId: number, dto: AiChatDto) {
    let conversation: AiConversationEntity | null = null;
    if (dto.conversationId) {
      conversation = await this.convRepo.findOne({
        where: { id: dto.conversationId, familyId, userId },
      });
      if (!conversation) throw new NotFoundException('会话不存在');
    } else {
      conversation = await this.convRepo.save(
        this.convRepo.create({
          familyId,
          userId,
          title: dto.message.slice(0, 30),
        }),
      );
    }

    const systemPrompt =
      '你是「种子家庭智慧管家」AI助手，擅长金刚智慧、家庭健康、亲子与财富规划。回答需简洁、可执行、温和。';

    const messages = await this.context.buildMessages(
      Number(conversation.id),
      familyId,
      systemPrompt,
      conversation.contextSummary,
    );
    messages.push({ role: 'user', content: dto.message });

    await this.context.appendAndRefresh(
      Number(conversation.id),
      familyId,
      'user',
      dto.message,
    );

    const result = await this.llm.chat(messages);
    await this.context.appendAndRefresh(
      Number(conversation.id),
      familyId,
      'assistant',
      result.content,
    );

    return {
      conversationId: Number(conversation.id),
      reply: result.content,
      model: result.model,
    };
  }

  listConversations(familyId: number, userId: number) {
    return this.convRepo.find({
      where: { familyId, userId },
      order: { id: 'DESC' },
      take: 50,
    });
  }

  async listMessages(familyId: number, conversationId: number) {
    return this.messageRepo.find({
      where: { familyId, conversationId },
      order: { id: 'ASC' },
    });
  }

  /**
   * AI 生成个性化家庭方案
   */
  async generateFamilyPlan(familyId: number, userId: number, dto: GenerateFamilyPlanDto) {
    const planType = dto.planType || 'weekly';
    const focus = dto.focus || '综合平衡：健康、学习、亲子、金刚实践';
    const result = await this.llm.chat([
      {
        role: 'system',
        content: '你是家庭生活规划顾问，输出结构化中文方案，包含目标、每日行动、复盘要点。',
      },
      {
        role: 'user',
        content: `请为家庭生成${planType}方案，关注点：${focus}`,
      },
    ]);

    const plan = await this.planRepo.save(
      this.planRepo.create({
        familyId,
        title: `${planType}家庭方案`,
        planType,
        content: result.content,
        createdBy: userId,
      }),
    );
    return plan;
  }

  listPlans(familyId: number) {
    return this.planRepo.find({
      where: { familyId },
      order: { id: 'DESC' },
      take: 30,
    });
  }

  listDailyReviews(familyId: number) {
    return this.reviewRepo.find({
      where: { familyId },
      order: { reviewDate: 'DESC' },
      take: 30,
    });
  }
}
