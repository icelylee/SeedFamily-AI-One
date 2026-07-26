import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { AgeGroup } from '../../../common/enums/role.enum';

/**
 * 运动打卡实体
 * 用途：成人/儿童/老人日常运动记录
 */
@Entity('sf_exercise_record')
export class ExerciseRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'record_date', type: 'date' })
  recordDate!: string;

  @Column({ name: 'exercise_type', type: 'varchar', length: 64 })
  exerciseType!: string;

  @Column({ name: 'duration_minutes', type: 'int', default: 0 })
  durationMinutes!: number;

  @Column({ type: 'varchar', length: 32, default: 'medium' })
  intensity!: string;

  @Column({ name: 'age_group', type: 'varchar', length: 32, default: AgeGroup.ADULT })
  ageGroup!: AgeGroup;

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
