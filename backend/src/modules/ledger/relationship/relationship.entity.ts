import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 人际关系记录实体
 * 用途：记录重要人际互动与情绪标签
 */
@Entity('sf_relationship_record')
export class RelationshipRecordEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ name: 'family_id', type: 'bigint', unsigned: true })
  familyId!: number;

  @Column({ name: 'member_id', type: 'bigint', unsigned: true })
  memberId!: number;

  @Column({ name: 'person_name', type: 'varchar', length: 64 })
  personName!: string;

  @Column({ name: 'relation_type', type: 'varchar', length: 64 })
  relationType!: string;

  @Column({ name: 'event_date', type: 'date' })
  eventDate!: string;

  @Column({ type: 'text' })
  content!: string;

  @Column({ name: 'emotion_tag', type: 'varchar', length: 32, nullable: true })
  emotionTag!: string | null;

  @Column({ name: 'created_by', type: 'bigint', unsigned: true })
  createdBy!: number;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
