import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 六时书记录实体
 * 用途：金刚智慧体系中按时段记录身心状态
 */
@Entity('sf_six_time_record')
export class SixTimeRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'record_date', type: 'date' })
  recordDate!: string;

  @Column({ name: 'time_slot', type: 'varchar', length: 32, comment: 'dawn/morning/noon/afternoon/evening/night' })
  timeSlot!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ type: 'varchar', length: 32, nullable: true })
  mood!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
