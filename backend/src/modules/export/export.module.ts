import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WealthRecordEntity } from '../ledger/wealth/wealth.entity';
import { SixTimeRecordEntity } from '../vajra/six-time/six-time.entity';
import { YogaCheckinEntity } from '../yoga/yoga.entity';
import { ExportController } from './export.controller';
import { ExportService } from './export.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      WealthRecordEntity,
      SixTimeRecordEntity,
      YogaCheckinEntity,
    ]),
  ],
  controllers: [ExportController],
  providers: [ExportService],
})
export class ExportModule {}
