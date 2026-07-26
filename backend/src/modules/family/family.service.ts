import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { FamilyRole } from '../../common/enums/role.enum';
import { FamilyMemberEntity } from '../member/member.entity';
import { CreateFamilyDto, JoinFamilyDto } from './dto/family.dto';
import { FamilyEntity } from './family.entity';

/**
 * 家庭服务
 * 用途：创建家庭、邀请码加入、查询我的家庭列表
 */
@Injectable()
export class FamilyService {
  constructor(
    @InjectRepository(FamilyEntity)
    private readonly familyRepo: Repository<FamilyEntity>,
    @InjectRepository(FamilyMemberEntity)
    private readonly memberRepo: Repository<FamilyMemberEntity>,
  ) {}

  async create(userId: number, nickname: string, dto: CreateFamilyDto) {
    const family = await this.familyRepo.save(
      this.familyRepo.create({
        name: dto.name,
        description: dto.description || null,
        code: uuidv4().replace(/-/g, '').slice(0, 8).toUpperCase(),
        ownerUserId: userId,
      }),
    );
    await this.memberRepo.save(
      this.memberRepo.create({
        familyId: family.id,
        userId,
        displayName: nickname,
        role: FamilyRole.ADMIN,
        relation: '本人',
      }),
    );
    return family;
  }

  async join(userId: number, nickname: string, dto: JoinFamilyDto) {
    const family = await this.familyRepo.findOne({ where: { code: dto.code, status: 1 } });
    if (!family) throw new BadRequestException('邀请码无效');

    const exists = await this.memberRepo.findOne({
      where: { familyId: family.id, userId, status: 1 },
    });
    if (exists) throw new BadRequestException('已在该家庭中');

    const member = await this.memberRepo.save(
      this.memberRepo.create({
        familyId: family.id,
        userId,
        displayName: dto.displayName || nickname,
        role: FamilyRole.MEMBER,
      }),
    );
    return { family, member };
  }

  async listMine(userId: number) {
    const members = await this.memberRepo.find({ where: { userId, status: 1 } });
    if (!members.length) return [];
    const familyIds = members.map((m) => m.familyId);
    const families = await this.familyRepo
      .createQueryBuilder('f')
      .where('f.id IN (:...ids)', { ids: familyIds })
      .getMany();
    return families.map((f) => {
      const m = members.find((x) => Number(x.familyId) === Number(f.id));
      return {
        ...f,
        myRole: m?.role,
        myMemberId: m ? Number(m.id) : null,
      };
    });
  }
}
