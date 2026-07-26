import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SixTimeController } from './sixtime.controller';
import { SixTimeRecordEntity } from './six-time.entity';
import { SixTimeService } from './sixtime.service';

/**
 * 六时书 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([SixTimeRecordEntity])],
  controllers: [SixTimeController],
  providers: [SixTimeService],
  exports: [SixTimeService],
})
export class SixTimeModule {}
