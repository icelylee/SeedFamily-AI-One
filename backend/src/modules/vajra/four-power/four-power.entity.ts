import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 四力量清理实体
 * 用途：记录悔力/依止力/对治力/誓愿力的清理实践
 */
@Entity('sf_four_power_record')
export class FourPowerRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'record_date', type: 'date' })
  recordDate!: string;

  @Column({ name: 'regret_power', type: 'text', nullable: true })
  regretPower!: string | null;

  @Column({ name: 'rely_power', type: 'text', nullable: true })
  relyPower!: string | null;

  @Column({ name: 'remedy_power', type: 'text', nullable: true })
  remedyPower!: string | null;

  @Column({ name: 'resolve_power', type: 'text', nullable: true })
  resolvePower!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
