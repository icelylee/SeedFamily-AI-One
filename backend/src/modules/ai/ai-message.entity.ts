import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

/**
 * AI 对话消息实体
 * 用途：保存多轮对话历史，供上下文管理裁剪
 */
@Entity('sf_ai_message')
export class AiMessageEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'conversation_id', type: 'bigint', unsigned: true })
  conversationId!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ type: 'varchar', length: 16 })
  role!: string;

  @Column({ type: 'mediumtext' })
  content!: string;

  @Column({ name: 'token_usage', type: 'int', nullable: true, default: 0 })
  tokenUsage!: number | null;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;
}
