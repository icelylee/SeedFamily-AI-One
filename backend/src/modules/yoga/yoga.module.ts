import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { YogaController } from './yoga.controller';
import { YogaCheckinEntity } from './yoga.entity';
import { YogaService } from './yoga.service';

/**
 * 瑜伽冥想打卡 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([YogaCheckinEntity])],
  controllers: [YogaController],
  providers: [YogaService],
  exports: [YogaService],
})
export class YogaModule {}
