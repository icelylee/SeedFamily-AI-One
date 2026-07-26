import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * AI 个性化家庭方案实体
 * 用途：保存 AI 生成的周/月家庭方案
 */
@Entity('sf_ai_family_plan')
export class AiFamilyPlanEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ type: 'varchar', length: 128 })
  title!: string;

  @Column({ name: 'plan_type', type: 'varchar', length: 64, default: 'weekly' })
  planType!: string;

  @Column({ type: 'mediumtext' })
  content!: string;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
