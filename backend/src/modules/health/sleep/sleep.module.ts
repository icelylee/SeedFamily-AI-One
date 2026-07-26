import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SleepController } from './sleep.controller';
import { SleepRecordEntity } from './sleep.entity';
import { SleepService } from './sleep.service';

/**
 * 睡眠追踪 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([SleepRecordEntity])],
  controllers: [SleepController],
  providers: [SleepService],
  exports: [SleepService],
})
export class SleepModule {}
