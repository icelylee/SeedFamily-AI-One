import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AgeGroup, FamilyRole } from '../../common/enums/role.enum';

/**
 * 家庭成员实体
 * 用途：用户与家庭关联、RBAC 角色、年龄段档案
 */
@Entity('sf_family_member')
export class FamilyMemberEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true, comment: '家庭ID' })
  familyId!: number;

  @Column({ name: 'user_id', type: 'bigint', unsigned: true, nullable: true, comment: '关联用户ID' })
  userId!: number | null;

  @Column({ name: 'display_name', type: 'varchar', length: 64, comment: '显示名' })
  displayName!: string;

  @Column({ type: 'varchar', length: 32, default: FamilyRole.MEMBER, comment: '角色' })
  role!: FamilyRole;

  @Column({ name: 'age_group', type: 'varchar', length: 32, default: AgeGroup.ADULT })
  ageGroup!: AgeGroup;

  @Column({ type: 'varchar', length: 16, nullable: true })
  gender!: string | null;

  @Column({ type: 'date', nullable: true })
  birthday!: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true, comment: '与创建人关系' })
  relation!: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  avatar!: string | null;

  @Column({ type: 'tinyint', default: 1 })
  status!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
