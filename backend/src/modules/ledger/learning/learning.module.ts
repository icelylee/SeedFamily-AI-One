import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningController } from './learning.controller';
import { LearningRecordEntity } from './learning.entity';
import { LearningService } from './learning.service';

/**
 * 个人学习打卡 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([LearningRecordEntity])],
  controllers: [LearningController],
  providers: [LearningService],
  exports: [LearningService],
})
export class LearningModule {}
