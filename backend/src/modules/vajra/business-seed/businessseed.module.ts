import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BusinessSeedController } from './businessseed.controller';
import { BusinessSeedEntity } from './business-seed.entity';
import { BusinessSeedService } from './businessseed.service';

/**
 * 商业种子台账 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([BusinessSeedEntity])],
  controllers: [BusinessSeedController],
  providers: [BusinessSeedService],
  exports: [BusinessSeedService],
})
export class BusinessSeedModule {}
