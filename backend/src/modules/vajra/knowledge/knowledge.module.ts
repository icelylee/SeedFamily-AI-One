import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KnowledgeController } from './knowledge.controller';
import { VajraKnowledgeEntity } from './knowledge.entity';
import { KnowledgeService } from './knowledge.service';

/**
 * 能断金刚知识库 CRUD 模板 - 模块
 */
@Module({
  imports: [TypeOrmModule.forFeature([VajraKnowledgeEntity])],
  controllers: [KnowledgeController],
  providers: [KnowledgeService],
  exports: [KnowledgeService],
})
export class KnowledgeModule {}
