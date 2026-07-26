import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FamilyMemberEntity } from '../member/member.entity';
import { FamilyController } from './family.controller';
import { FamilyEntity } from './family.entity';
import { FamilyService } from './family.service';

@Module({
  imports: [TypeOrmModule.forFeature([FamilyEntity, FamilyMemberEntity])],
  controllers: [FamilyController],
  providers: [FamilyService],
  exports: [FamilyService],
})
export class FamilyModule {}
