import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { FamilyRole } from '../../common/enums/role.enum';
import { FamilyEntity } from '../family/family.entity';
import { FamilyMemberEntity } from '../member/member.entity';
import { UserEntity } from '../user/user.entity';
import { AuthLoginResult, JwtPayload } from './auth.types';
import { LoginDto, RegisterDto } from './dto/auth.dto';

/**
 * 认证服务
 * 用途：注册/登录/签发 JWT，并绑定家庭上下文
 */
@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepo: Repository<UserEntity>,
    @InjectRepository(FamilyEntity)
    private readonly familyRepo: Repository<FamilyEntity>,
    @InjectRepository(FamilyMemberEntity)
    private readonly memberRepo: Repository<FamilyMemberEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthLoginResult> {
    const exists = await this.userRepo.findOne({ where: { username: dto.username } });
    if (exists) {
      throw new BadRequestException('用户名已存在');
    }

    const user = await this.userRepo.save(
      this.userRepo.create({
        username: dto.username,
        passwordHash: await bcrypt.hash(dto.password, 10),
        nickname: dto.nickname || dto.username,
      }),
    );

    let familyId: number | null = null;
    let memberId: number | null = null;
    let role: FamilyRole | null = null;

    // 注册时可同步创建家庭，创建人自动成为 admin
    if (dto.familyName) {
      const family = await this.familyRepo.save(
        this.familyRepo.create({
          name: dto.familyName,
          code: uuidv4().replace(/-/g, '').slice(0, 8).toUpperCase(),
          ownerUserId: user.id,
          description: '种子家庭',
        }),
      );
      const member = await this.memberRepo.save(
        this.memberRepo.create({
          familyId: family.id,
          userId: user.id,
          displayName: user.nickname,
          role: FamilyRole.ADMIN,
          relation: '本人',
        }),
      );
      familyId = Number(family.id);
      memberId = Number(member.id);
      role = FamilyRole.ADMIN;
    }

    return this.issueToken(user, familyId, memberId, role);
  }

  async login(dto: LoginDto): Promise<AuthLoginResult> {
    const user = await this.userRepo.findOne({ where: { username: dto.username } });
    if (!user || user.status !== 1) {
      throw new UnauthorizedException('用户名或密码错误');
    }
    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('用户名或密码错误');
    }

    user.lastLoginAt = new Date();
    await this.userRepo.save(user);

    // 默认取该用户最近加入的一个家庭上下文
    const member = await this.memberRepo.findOne({
      where: { userId: user.id, status: 1 },
      order: { id: 'DESC' },
    });

    return this.issueToken(
      user,
      member ? Number(member.familyId) : null,
      member ? Number(member.id) : null,
      member ? member.role : null,
    );
  }

  async switchFamily(userId: number, familyId: number): Promise<AuthLoginResult> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) throw new UnauthorizedException('用户不存在');

    const member = await this.memberRepo.findOne({
      where: { userId, familyId, status: 1 },
    });
    if (!member) {
      throw new BadRequestException('你不是该家庭成员');
    }

    return this.issueToken(user, Number(familyId), Number(member.id), member.role);
  }

  private issueToken(
    user: UserEntity,
    familyId: number | null,
    memberId: number | null,
    role: FamilyRole | null,
  ): AuthLoginResult {
    const payload: JwtPayload = {
      sub: Number(user.id),
      username: user.username,
      familyId,
      memberId,
      role,
    };
    return {
      accessToken: this.jwtService.sign(payload),
      user: {
        id: Number(user.id),
        username: user.username,
        nickname: user.nickname,
        familyId,
        memberId,
        role,
      },
    };
  }
}
