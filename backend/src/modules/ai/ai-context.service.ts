import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RedisService } from '../../redis/redis.service';
import { AiMessageEntity } from './ai-message.entity';
import { LlmMessage } from './llm.service';

/**
 * AI 上下文管理服务
 * 用途：按会话裁剪历史消息，并用 Redis 缓存近期上下文
 */
@Injectable()
export class AiContextService {
  constructor(
    @InjectRepository(AiMessageEntity)
    private readonly messageRepo: Repository<AiMessageEntity>,
    private readonly redis: RedisService,
    private readonly config: ConfigService,
  ) {}

  private cacheKey(conversationId: number): string {
    return `sf:ai:ctx:${conversationId}`;
  }

  /**
   * 构建发给大模型的消息列表
   * 规则：system 摘要 + 最近 N 条消息
   */
  async buildMessages(
    conversationId: number,
    familyId: number,
    systemPrompt: string,
    contextSummary?: string | null,
  ): Promise<LlmMessage[]> {
    const max = this.config.get<number>('AI_CONTEXT_MAX_MESSAGES', 20);
    const cacheKey = this.cacheKey(conversationId);

    let recent = await this.redis.getJson<LlmMessage[]>(cacheKey);
    if (!recent) {
      const rows = await this.messageRepo.find({
        where: { conversationId, familyId },
        order: { id: 'DESC' },
        take: max,
      });
      recent = rows
        .reverse()
        .map((r) => ({
          role: r.role as LlmMessage['role'],
          content: r.content,
        }))
        .filter((m) => m.role === 'user' || m.role === 'assistant');
      await this.redis.setJson(cacheKey, recent, 3600);
    }

    const messages: LlmMessage[] = [
      {
        role: 'system',
        content: contextSummary
          ? `${systemPrompt}\n\n【历史摘要】\n${contextSummary}`
          : systemPrompt,
      },
      ...recent,
    ];
    return messages;
  }

  /** 写入新消息后刷新缓存 */
  async appendAndRefresh(
    conversationId: number,
    familyId: number,
    role: 'user' | 'assistant',
    content: string,
  ): Promise<void> {
    await this.messageRepo.save(
      this.messageRepo.create({
        conversationId,
        familyId,
        role,
        content,
        tokenUsage: Math.ceil(content.length / 4),
      }),
    );

    const max = this.config.get<number>('AI_CONTEXT_MAX_MESSAGES', 20);
    const rows = await this.messageRepo.find({
      where: { conversationId, familyId },
      order: { id: 'DESC' },
      take: max,
    });
    const recent = rows
      .reverse()
      .filter((r) => r.role === 'user' || r.role === 'assistant')
      .map((r) => ({
        role: r.role as LlmMessage['role'],
        content: r.content,
      }));
    await this.redis.setJson(this.cacheKey(conversationId), recent, 3600);
  }
}
