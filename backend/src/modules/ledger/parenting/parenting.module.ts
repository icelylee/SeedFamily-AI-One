import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParentingController } from './parenting.controller';
import { ParentingRecordEntity } from './parenting.entity';
import { ParentingService } from './parenting.service';

/**
 * 亲子记录 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([ParentingRecordEntity])],
  controllers: [ParentingController],
  providers: [ParentingService],
  exports: [ParentingService],
})
export class ParentingModule {}
