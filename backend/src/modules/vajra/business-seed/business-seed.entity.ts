import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 商业种子台账实体
 * 用途：记录商业/技能/关系类种子投入与收获
 */
@Entity('sf_business_seed')
export class BusinessSeedEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'seed_name', type: 'varchar', length: 128 })
  seedName!: string;

  @Column({ name: 'seed_type', type: 'varchar', length: 64, default: 'business' })
  seedType!: string;

  @Column({ type: 'decimal', precision: 14, scale: 2, nullable: true })
  amount!: string | null;

  @Column({ name: 'expected_result', type: 'text', nullable: true })
  expectedResult!: string | null;

  @Column({ name: 'actual_result', type: 'text', nullable: true })
  actualResult!: string | null;

  @Column({ type: 'varchar', length: 32, default: 'sowing' })
  status!: string;

  @Column({ name: 'sow_date', type: 'date', nullable: true })
  sowDate!: string | null;

  @Column({ name: 'harvest_date', type: 'date', nullable: true })
  harvestDate!: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  remark!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
