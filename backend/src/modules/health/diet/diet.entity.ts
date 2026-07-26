import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 膳食记录实体
 * 用途：全年龄段日常膳食与饮水记录（不含罕见病诊疗）
 */
@Entity('sf_diet_record')
export class DietRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'record_date', type: 'date' })
  recordDate!: string;

  @Column({ name: 'meal_type', type: 'varchar', length: 32 })
  mealType!: string;

  @Column({ name: 'food_items', type: 'text' })
  foodItems!: string;

  @Column({ type: 'int', nullable: true })
  calories!: number | null;

  @Column({ name: 'water_ml', type: 'int', default: 0 })
  waterMl!: number;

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
