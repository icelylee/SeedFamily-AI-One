import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FamilyRole } from '../../common/enums/role.enum';
import { CreateMemberDto, UpdateMemberDto } from './dto/member.dto';
import { FamilyMemberEntity } from './member.entity';

/**
 * 家庭成员服务
 * 用途：成员档案 CRUD，按家庭隔离
 */
@Injectable()
export class MemberService {
  constructor(
    @InjectRepository(FamilyMemberEntity)
    private readonly memberRepo: Repository<FamilyMemberEntity>,
  ) {}

  list(familyId: number) {
    return this.memberRepo.find({
      where: { familyId, status: 1 },
      order: { id: 'ASC' },
    });
  }

  async create(familyId: number, dto: CreateMemberDto) {
    return this.memberRepo.save(
      this.memberRepo.create({
        familyId,
        displayName: dto.displayName,
        ageGroup: dto.ageGroup,
        gender: dto.gender || null,
        relation: dto.relation || null,
        birthday: dto.birthday || null,
        role: FamilyRole.MEMBER,
        userId: null,
      }),
    );
  }

  async update(
    familyId: number,
    id: number,
    dto: UpdateMemberDto,
    operatorRole: FamilyRole | null,
  ) {
    if (dto.role && operatorRole !== FamilyRole.ADMIN) {
      throw new ForbiddenException('仅管理员可修改角色');
    }
    const row = await this.memberRepo.findOne({ where: { id, familyId } });
    if (!row) throw new NotFoundException('成员不存在');
    Object.assign(row, dto);
    return this.memberRepo.save(row);
  }

  async remove(familyId: number, id: number) {
    const row = await this.memberRepo.findOne({ where: { id, familyId } });
    if (!row) throw new NotFoundException('成员不存在');
    await this.memberRepo.softRemove(row);
    return true;
  }
}
