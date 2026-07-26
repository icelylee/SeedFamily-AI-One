import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

/**
 * 站内消息实体
 * 用途：提醒任务、AI复盘等消息落库展示
 */
@Entity('sf_notification')
export class NotificationEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'user_id', type: 'bigint', unsigned: true })
  userId!: number;

  @Column({ type: 'varchar', length: 128 })
  title!: string;

  @Column({ type: 'varchar', length: 512 })
  content!: string;

  @Column({ type: 'varchar', length: 32, default: 'reminder' })
  type!: string;

  @Column({ name: 'is_read', type: 'tinyint', default: 0 })
  isRead!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;
}
