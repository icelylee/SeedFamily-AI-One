import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AiModule } from './modules/ai/ai.module';
import { AuthModule } from './modules/auth/auth.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ExportModule } from './modules/export/export.module';
import { FamilyModule } from './modules/family/family.module';
import { DietModule } from './modules/health/diet/diet.module';
import { ExerciseModule } from './modules/health/exercise/exercise.module';
import { SleepModule } from './modules/health/sleep/sleep.module';
import { LearningModule } from './modules/ledger/learning/learning.module';
import { ParentingModule } from './modules/ledger/parenting/parenting.module';
import { RelationshipModule } from './modules/ledger/relationship/relationship.module';
import { WealthModule } from './modules/ledger/wealth/wealth.module';
import { MemberModule } from './modules/member/member.module';
import { ReminderModule } from './modules/reminder/reminder.module';
import { BusinessSeedModule } from './modules/vajra/business-seed/businessseed.module';
import { FourPowerModule } from './modules/vajra/four-power/fourpower.module';
import { KnowledgeModule } from './modules/vajra/knowledge/knowledge.module';
import { SeedStepModule } from './modules/vajra/seed-step/seedstep.module';
import { SixTimeModule } from './modules/vajra/six-time/sixtime.module';
import { YogaModule } from './modules/yoga/yoga.module';
import { RedisModule } from './redis/redis.module';
import { AppScheduleModule } from './schedule/schedule.module';

/**
 * 根模块
 * 用途：组装配置、数据库、限流、业务模块与定时任务
 *
 * 注意：业务模块文件名由生成器产出（如 sixtime.module.ts），
 * 面试时可说明「按业务域拆 Module/Controller/Service/Entity/DTO」。
 */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: (config.get<number>('THROTTLE_TTL', 60) || 60) * 1000,
          limit: config.get<number>('THROTTLE_LIMIT', 60) || 60,
        },
      ],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST', '127.0.0.1'),
        port: config.get<number>('DB_PORT', 3306),
        username: config.get<string>('DB_USERNAME', 'root'),
        password: config.get<string>('DB_PASSWORD', ''),
        database: config.get<string>('DB_DATABASE', 'seed_family'),
        autoLoadEntities: true,
        synchronize: config.get<string>('DB_SYNC', 'false') === 'true',
        logging: config.get<string>('DB_LOGGING', 'false') === 'true',
        timezone: '+08:00',
        charset: 'utf8mb4',
      }),
    }),
    ScheduleModule.forRoot(),
    RedisModule,
    AuthModule,
    FamilyModule,
    MemberModule,
    SixTimeModule,
    FourPowerModule,
    SeedStepModule,
    KnowledgeModule,
    BusinessSeedModule,
    YogaModule,
    DietModule,
    SleepModule,
    ExerciseModule,
    WealthModule,
    RelationshipModule,
    ParentingModule,
    LearningModule,
    ReminderModule,
    AiModule,
    DashboardModule,
    ExportModule,
    AppScheduleModule,
  ],
  providers: [
    {
      // 全局限流守卫
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
