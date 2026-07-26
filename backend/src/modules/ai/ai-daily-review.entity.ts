import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * AI 每日复盘实体
 * 用途：定时任务聚合家庭数据后生成复盘报告
 */
@Entity('sf_ai_daily_review')
export class AiDailyReviewEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'review_date', type: 'date' })
  reviewDate!: string;

  @Column({ type: 'mediumtext' })
  summary!: string;

  @Column({ type: 'mediumtext', nullable: true })
  suggestions!: string | null;

  @Column({ name: 'raw_payload', type: 'json', nullable: true })
  rawPayload!: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;
}
