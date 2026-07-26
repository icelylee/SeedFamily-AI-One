import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DietController } from './diet.controller';
import { DietRecordEntity } from './diet.entity';
import { DietService } from './diet.service';

/**
 * 膳食记录 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([DietRecordEntity])],
  controllers: [DietController],
  providers: [DietService],
  exports: [DietService],
})
export class DietModule {}
