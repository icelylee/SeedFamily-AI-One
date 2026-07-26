import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, Repository } from 'typeorm';
import { AiDailyReviewEntity } from '../modules/ai/ai-daily-review.entity';
import { LlmService } from '../modules/ai/llm.service';
import { FamilyEntity } from '../modules/family/family.entity';
import { DietRecordEntity } from '../modules/health/diet/diet.entity';
import { YogaCheckinEntity } from '../modules/yoga/yoga.entity';
import { NotificationEntity } from '../modules/reminder/notification.entity';
import { ReminderTaskEntity } from '../modules/reminder/reminder.entity';
import { FamilyMemberEntity } from '../modules/member/member.entity';
import { FamilyRole } from '../common/enums/role.enum';
import { RedisService } from '../redis/redis.service';

/**
 * 定时任务服务模板
 * 用途：
 * 1) 每日自动复盘（聚合家庭数据 + 调用 LLM）
 * 2) 扫描提醒任务并写入 Redis 队列 / 站内消息
 */
@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly config: ConfigService,
    private readonly redis: RedisService,
    private readonly llm: LlmService,
    @InjectRepository(FamilyEntity)
    private readonly familyRepo: Repository<FamilyEntity>,
    @InjectRepository(AiDailyReviewEntity)
    private readonly reviewRepo: Repository<AiDailyReviewEntity>,
    @InjectRepository(DietRecordEntity)
    private readonly dietRepo: Repository<DietRecordEntity>,
    @InjectRepository(YogaCheckinEntity)
    private readonly yogaRepo: Repository<YogaCheckinEntity>,
    @InjectRepository(ReminderTaskEntity)
    private readonly reminderRepo: Repository<ReminderTaskEntity>,
    @InjectRepository(NotificationEntity)
    private readonly noticeRepo: Repository<NotificationEntity>,
    @InjectRepository(FamilyMemberEntity)
    private readonly memberRepo: Repository<FamilyMemberEntity>,
  ) {}

  /**
   * 每日复盘定时任务
   * 默认每天 22:00；可用环境变量 CRON_DAILY_REVIEW 覆盖（Nest Cron 装饰器为编译期常量，
   * 这里用每分钟检查开关 + 内置时间判断的简化策略，便于本地演示）
   */
  @Cron(CronExpression.EVERY_DAY_AT_10PM)
  async handleDailyReview(): Promise<void> {
    if (this.config.get<string>('CRON_DAILY_REVIEW_ENABLED', 'true') !== 'true') {
      return;
    }
    this.logger.log('开始执行每日自动复盘');
    const families = await this.familyRepo.find({ where: { status: 1 } });
    const today = new Date().toISOString().slice(0, 10);

    for (const family of families) {
      const familyId = Number(family.id);
      const dietCount = await this.dietRepo.count({ where: { familyId, recordDate: today } });
      const yogaCount = await this.yogaRepo.count({ where: { familyId, checkinDate: today } });
      const payload = { dietCount, yogaCount, date: today };

      const llmResult = await this.llm.chat([
        {
          role: 'system',
          content: '你是家庭复盘助手，根据当日数据给出温暖、可执行的复盘摘要与建议。',
        },
        {
          role: 'user',
          content: `家庭「${family.name}」今日数据：膳食${dietCount}条，瑜伽/冥想${yogaCount}次。请输出复盘摘要与明日建议。`,
        },
      ]);

      const existing = await this.reviewRepo.findOne({
        where: { familyId, reviewDate: today },
      });
      if (existing) {
        existing.summary = llmResult.content;
        existing.suggestions = '见摘要末尾建议';
        existing.rawPayload = payload;
        await this.reviewRepo.save(existing);
      } else {
        await this.reviewRepo.save(
          this.reviewRepo.create({
            familyId,
            reviewDate: today,
            summary: llmResult.content,
            suggestions: '见摘要末尾建议',
            rawPayload: payload,
          }),
        );
      }

      // 给家庭管理员发送站内通知
      const admins = await this.memberRepo.find({
        where: { familyId, role: FamilyRole.ADMIN, status: 1 },
      });
      for (const admin of admins) {
        if (!admin.userId) continue;
        await this.noticeRepo.save(
          this.noticeRepo.create({
            familyId,
            userId: admin.userId,
            title: '每日复盘已生成',
            content: `家庭「${family.name}」${today} 复盘已完成，请前往 AI 复盘查看。`,
            type: 'ai_review',
          }),
        );
      }
    }
    this.logger.log('每日自动复盘完成');
  }

  /**
   * 每分钟扫描到期提醒任务
   * 用途：Redis 队列 + 站内消息双写，演示定时提醒链路
   */
  @Cron(CronExpression.EVERY_MINUTE)
  async handleReminders(): Promise<void> {
    if (this.config.get<string>('CRON_REMINDER_ENABLED', 'true') !== 'true') {
      return;
    }
    const now = new Date();
    const dueList = await this.reminderRepo.find({
      where: {
        status: 'active',
        remindAt: LessThanOrEqual(now),
      },
      take: 50,
    });

    for (const task of dueList) {
      await this.redis.pushReminder(Number(task.id));
      // 通知创建人
      await this.noticeRepo.save(
        this.noticeRepo.create({
          familyId: task.familyId,
          userId: task.createdBy,
          title: task.title,
          content: task.content,
          type: 'reminder',
        }),
      );
      task.lastTriggeredAt = now;
      // 一次性提醒执行后标记完成
      if (!task.cronExpr) {
        task.status = 'done';
      }
      await this.reminderRepo.save(task);
    }

    // 消费队列（演示用：弹出并记日志）
    let popped = await this.redis.popReminder();
    while (popped) {
      this.logger.debug(`Redis 提醒队列消费 taskId=${popped}`);
      popped = await this.redis.popReminder();
    }
  }
}
