import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DietRecordEntity } from '../health/diet/diet.entity';
import { LearningRecordEntity } from '../ledger/learning/learning.entity';
import { WealthRecordEntity } from '../ledger/wealth/wealth.entity';
import { SixTimeRecordEntity } from '../vajra/six-time/six-time.entity';
import { YogaCheckinEntity } from '../yoga/yoga.entity';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      SixTimeRecordEntity,
      YogaCheckinEntity,
      WealthRecordEntity,
      DietRecordEntity,
      LearningRecordEntity,
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
