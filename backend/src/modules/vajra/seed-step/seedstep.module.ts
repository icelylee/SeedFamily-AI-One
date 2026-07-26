import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeedStepController } from './seedstep.controller';
import { SeedStepPlanEntity } from './seed-step.entity';
import { SeedStepService } from './seedstep.service';

/**
 * 种子四步骤规划 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([SeedStepPlanEntity])],
  controllers: [SeedStepController],
  providers: [SeedStepService],
  exports: [SeedStepService],
})
export class SeedStepModule {}
