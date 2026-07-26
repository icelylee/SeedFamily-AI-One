import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WealthController } from './wealth.controller';
import { WealthRecordEntity } from './wealth.entity';
import { WealthService } from './wealth.service';

/**
 * 财富记账 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([WealthRecordEntity])],
  controllers: [WealthController],
  providers: [WealthService],
  exports: [WealthService],
})
export class WealthModule {}
