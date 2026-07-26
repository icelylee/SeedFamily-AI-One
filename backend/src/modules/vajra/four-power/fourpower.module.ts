import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FourPowerController } from './fourpower.controller';
import { FourPowerRecordEntity } from './four-power.entity';
import { FourPowerService } from './fourpower.service';

/**
 * 四力量清理 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([FourPowerRecordEntity])],
  controllers: [FourPowerController],
  providers: [FourPowerService],
  exports: [FourPowerService],
})
export class FourPowerModule {}
