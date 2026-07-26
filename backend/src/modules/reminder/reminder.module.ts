import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationController } from './notification.controller';
import { NotificationEntity } from './notification.entity';
import { ReminderController } from './reminder.controller';
import { ReminderTaskEntity } from './reminder.entity';
import { ReminderService } from './reminder.service';

/**
 * 定时提醒任务 CRUD 模板 - 模块
 * 同时挂载站内消息接口
 */
@Module({
  imports: [TypeOrmModule.forFeature([ReminderTaskEntity, NotificationEntity])],
  controllers: [ReminderController, NotificationController],
  providers: [ReminderService],
  exports: [ReminderService],
})
export class ReminderModule {}
