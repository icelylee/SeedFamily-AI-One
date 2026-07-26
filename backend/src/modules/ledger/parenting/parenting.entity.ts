import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 亲子记录实体
 * 用途：家长与孩子互动成长记录
 */
@Entity('sf_parenting_record')
export class ParentingRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'parent_member_id', type: 'bigint', unsigned: true })
  parentMemberId!: number;

  @Column({ name: 'child_member_id', type: 'bigint', unsigned: true })
  childMemberId!: number;

  @Column({ name: 'record_date', type: 'date' })
  recordDate!: string;

  @Column({ type: 'varchar', length: 128 })
  theme!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ name: 'growth_tag', type: 'varchar', length: 64, nullable: true })
  growthTag!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
