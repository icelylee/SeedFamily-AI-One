import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModule } from '../modules/ai/ai.module';
import { AiDailyReviewEntity } from '../modules/ai/ai-daily-review.entity';
import { FamilyEntity } from '../modules/family/family.entity';
import { DietRecordEntity } from '../modules/health/diet/diet.entity';
import { FamilyMemberEntity } from '../modules/member/member.entity';
import { NotificationEntity } from '../modules/reminder/notification.entity';
import { ReminderTaskEntity } from '../modules/reminder/reminder.entity';
import { YogaCheckinEntity } from '../modules/yoga/yoga.entity';
import { TasksService } from './tasks.service';

/**
 * 定时任务模块
 * 用途：挂载每日复盘与提醒扫描任务
 */
@Module({
  imports: [
    AiModule,
    TypeOrmModule.forFeature([
      FamilyEntity,
      AiDailyReviewEntity,
      DietRecordEntity,
      YogaCheckinEntity,
      ReminderTaskEntity,
      NotificationEntity,
      FamilyMemberEntity,
    ]),
  ],
  providers: [TasksService],
})
export class AppScheduleModule {}
