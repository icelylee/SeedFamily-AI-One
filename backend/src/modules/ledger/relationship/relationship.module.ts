import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RelationshipController } from './relationship.controller';
import { RelationshipRecordEntity } from './relationship.entity';
import { RelationshipService } from './relationship.service';

/**
 * 人际关系记录 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([RelationshipRecordEntity])],
  controllers: [RelationshipController],
  providers: [RelationshipService],
  exports: [RelationshipService],
})
export class RelationshipModule {}
