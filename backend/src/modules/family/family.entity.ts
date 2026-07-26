import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 家庭实体
 * 用途：家庭数据隔离的根节点
 */
@Entity('sf_family')
export class FamilyEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 128, comment: '家庭名称' })
  name!: string;

  @Column({ type: 'varchar', length: 32, unique: true, comment: '家庭邀请码' })
  code!: string;

  @Column({ name: 'owner_user_id', type: 'bigint', unsigned: true, comment: '创建人用户ID' })
  ownerUserId!: number;

  @Column({ type: 'varchar', length: 512, nullable: true, comment: '家庭简介' })
  description!: string | null;

  @Column({ type: 'tinyint', default: 1, comment: '1正常 0解散' })
  status!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
