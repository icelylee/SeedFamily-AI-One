import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PageResult } from '../../../common/dto/page-query.dto';
import { CreateKnowledgeDto, QueryKnowledgeDto, UpdateKnowledgeDto } from './dto/knowledge.dto';
import { VajraKnowledgeEntity } from './knowledge.entity';

/**
 * 能断金刚知识库 CRUD 模板
 * 用途：家庭隔离的基础增删改查，可作为其他业务模块模板
 */
@Injectable()
export class KnowledgeService {
  constructor(
    @InjectRepository(VajraKnowledgeEntity)
    private readonly repo: Repository<VajraKnowledgeEntity>,
  ) {}

  async create(familyId: number, userId: number, dto: CreateKnowledgeDto) {
    const payload: Record<string, unknown> = {
      ...dto,
      familyId,
      createdBy: userId,
    };
    const bedtime = (dto as { bedtime?: string }).bedtime;
    const wakeTime = (dto as { wakeTime?: string }).wakeTime;
    const remindAt = (dto as { remindAt?: string }).remindAt;
    if (bedtime) payload.bedtime = new Date(bedtime);
    if (wakeTime) payload.wakeTime = new Date(wakeTime);
    if (remindAt) payload.remindAt = new Date(remindAt);
    const entityRow = this.repo.create(payload as never);
    return this.repo.save(entityRow);
  }

  async findPage(familyId: number, query: QueryKnowledgeDto): Promise<PageResult<VajraKnowledgeEntity>> {
    const page = query.page || 1;
    const pageSize = query.pageSize || 10;
    const [list, total] = await this.repo.findAndCount({
      where: { familyId } as never,
      order: { id: 'DESC' } as never,
      skip: (page - 1) * pageSize,
      take: pageSize,
    });
    return { list, total, page, pageSize };
  }

  async findOne(familyId: number, id: number) {
    const row = await this.repo.findOne({ where: { id, familyId } as never });
    if (!row) throw new NotFoundException('记录不存在或不属于当前家庭');
    return row;
  }

  async update(familyId: number, id: number, dto: UpdateKnowledgeDto) {
    const row = await this.findOne(familyId, id);
    Object.assign(row, dto);
    return this.repo.save(row);
  }

  async remove(familyId: number, id: number) {
    const row = await this.findOne(familyId, id);
    await this.repo.softRemove(row);
    return true;
  }
}
