import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

/**
 * Redis 服务封装
 * 用途：统一封装常用命令，供定时任务与 AI 上下文使用
 */
@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client!: Redis;

  constructor(private readonly config: ConfigService) {}

  onModuleInit(): void {
    this.client = new Redis({
      host: this.config.get<string>('REDIS_HOST', '127.0.0.1'),
      port: Number(this.config.get('REDIS_PORT') || 6379),
      password: this.config.get<string>('REDIS_PASSWORD') || undefined,
      db: Number(this.config.get('REDIS_DB') || 0),
      maxRetriesPerRequest: 3,
      // 本地开发：Redis 未启动时不阻塞进程，业务调用时再报错
      retryStrategy: (times: number) => Math.min(times * 200, 2000),
    });

    this.client.on('connect', () => this.logger.log('Redis 已连接'));
    this.client.on('error', (err: Error) => {
      this.logger.error(`Redis 连接错误: ${err.message}`);
    });
  }

  async onModuleDestroy(): Promise<void> {
    if (this.client) {
      await this.client.quit();
    }
  }

  getClient(): Redis {
    return this.client;
  }

  /** 设置带过期时间的缓存 */
  async setJson(key: string, value: unknown, ttlSeconds: number): Promise<void> {
    await this.client.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  }

  async getJson<T>(key: string): Promise<T | null> {
    const raw = await this.client.get(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  }

  async del(key: string): Promise<void> {
    await this.client.del(key);
  }

  /** 提醒任务队列：推入待触发任务 ID */
  async pushReminder(taskId: number): Promise<void> {
    await this.client.lpush('sf:reminder:queue', String(taskId));
  }

  /** 提醒任务队列：弹出一个任务 ID */
  async popReminder(): Promise<number | null> {
    const id = await this.client.rpop('sf:reminder:queue');
    return id ? Number(id) : null;
  }
}
