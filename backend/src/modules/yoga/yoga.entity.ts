import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 妮古玛瑜伽/冥想打卡实体
 * 用途：练习打卡与复盘日志
 */
@Entity('sf_yoga_checkin')
export class YogaCheckinEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'checkin_date', type: 'date' })
  checkinDate!: string;

  @Column({ name: 'practice_type', type: 'varchar', length: 32, comment: 'niguma_yoga/meditation' })
  practiceType!: string;

  @Column({ name: 'duration_minutes', type: 'int', default: 0 })
  durationMinutes!: number;

  @Column({ type: 'varchar', length: 256, nullable: true })
  feeling!: string | null;

  @Column({ name: 'review_log', type: 'text', nullable: true })
  reviewLog!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
