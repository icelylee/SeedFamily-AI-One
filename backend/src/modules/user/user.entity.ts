import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

/**
 * 系统用户实体
 * 用途：账号登录与身份基础信息
 */
@Entity('sf_user')
export class UserEntity {
  @PrimaryGeneratedColumn({ type: 'bigint', unsigned: true })
  id!: number;

  @Column({ type: 'varchar', length: 64, unique: true, comment: '登录用户名' })
  username!: string;

  @Column({ name: 'password_hash', type: 'varchar', length: 255, comment: '密码哈希' })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 64, default: '', comment: '昵称' })
  nickname!: string;

  @Column({ type: 'varchar', length: 512, nullable: true, comment: '头像URL' })
  avatar!: string | null;

  @Column({ type: 'varchar', length: 32, nullable: true, comment: '手机号' })
  phone!: string | null;

  @Column({ type: 'varchar', length: 128, nullable: true, comment: '邮箱' })
  email!: string | null;

  @Column({ type: 'tinyint', default: 1, comment: '1启用 0禁用' })
  status!: number;

  @Column({ name: 'last_login_at', type: 'datetime', nullable: true })
  lastLoginAt!: Date | null;

  @CreateDateColumn({ name: 'created_at', type: 'datetime' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'datetime' })
  updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at', type: 'datetime', nullable: true })
  deletedAt!: Date | null;
}
