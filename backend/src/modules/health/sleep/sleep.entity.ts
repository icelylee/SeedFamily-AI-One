import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 睡眠追踪实体
 * 用途：记录入睡/起床与睡眠质量
 */
@Entity('sf_sleep_record')
export class SleepRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'sleep_date', type: 'date' })
  sleepDate!: string;

  @Column({ type: 'datetime' })
  bedtime!: Date;

  @Column({ name: 'wake_time', type: 'datetime' })
  wakeTime!: Date;

  @Column({ name: 'duration_minutes', type: 'int', default: 0 })
  durationMinutes!: number;

  @Column({ type: 'tinyint', default: 3, comment: '质量1-5' })
  quality!: number;

  @Column({ type: 'varchar', length: 512, nullable: true })
  note!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
