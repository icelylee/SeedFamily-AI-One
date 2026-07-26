import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExerciseController } from './exercise.controller';
import { ExerciseRecordEntity } from './exercise.entity';
import { ExerciseService } from './exercise.service';

/**
 * 运动打卡 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([ExerciseRecordEntity])],
  controllers: [ExerciseController],
  providers: [ExerciseService],
  exports: [ExerciseService],
})
export class ExerciseModule {}
