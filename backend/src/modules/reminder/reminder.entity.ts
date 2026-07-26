import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 定时提醒任务实体
 * 用途：配合 Redis 队列与 Schedule 模块触发站内提醒
 */
@Entity('sf_reminder_task')
export class ReminderTaskEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true, nullable: true })
  memberId!: number | null;

  @Column({ type: 'varchar', length: 128 })
  title!: string;

  @Column({ type: 'varchar', length: 512 })
  content!: string;

  @Column({ name: 'cron_expr', type: 'varchar', length: 64, nullable: true })
  cronExpr!: string | null;

  @Column({ name: 'remind_at', type: 'datetime', nullable: true })
  remindAt!: Date | null;

  @Column({ type: 'varchar', length: 32, default: 'in_app' })
  channel!: string;

  @Column({ type: 'varchar', length: 32, default: 'active' })
  status!: string;

  @Column({ name: 'last_triggered_at', type: 'datetime', nullable: true })
  lastTriggeredAt!: Date | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
