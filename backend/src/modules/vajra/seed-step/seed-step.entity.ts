import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 种子四步骤规划实体
 * 用途：发心-方法-行动-复盘闭环规划
 */
@Entity('sf_seed_step_plan')
export class SeedStepPlanEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ type: 'varchar', length: 128 })
  title!: string;

  @Column({ name: 'step1_intent', type: 'text', nullable: true })
  step1Intent!: string | null;

  @Column({ name: 'step2_method', type: 'text', nullable: true })
  step2Method!: string | null;

  @Column({ name: 'step3_action', type: 'text', nullable: true })
  step3Action!: string | null;

  @Column({ name: 'step4_review', type: 'text', nullable: true })
  step4Review!: string | null;

  @Column({ type: 'varchar', length: 32, default: 'draft' })
  status!: string;

  @Column({ name: 'target_date', type: 'date', nullable: true })
  targetDate!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
