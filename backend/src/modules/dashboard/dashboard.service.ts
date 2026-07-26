import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SixTimeRecordEntity } from '../vajra/six-time/six-time.entity';
import { YogaCheckinEntity } from '../yoga/yoga.entity';
import { WealthRecordEntity } from '../ledger/wealth/wealth.entity';
import { DietRecordEntity } from '../health/diet/diet.entity';
import { LearningRecordEntity } from '../ledger/learning/learning.entity';

/**
 * 数据可视化聚合服务
 * 用途：首页仪表盘统计与 ECharts 图表数据
 */
@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(SixTimeRecordEntity)
    private readonly sixTimeRepo: Repository<SixTimeRecordEntity>,
    @InjectRepository(YogaCheckinEntity)
    private readonly yogaRepo: Repository<YogaCheckinEntity>,
    @InjectRepository(WealthRecordEntity)
    private readonly wealthRepo: Repository<WealthRecordEntity>,
    @InjectRepository(DietRecordEntity)
    private readonly dietRepo: Repository<DietRecordEntity>,
    @InjectRepository(LearningRecordEntity)
    private readonly learningRepo: Repository<LearningRecordEntity>,
  ) {}

  async overview(familyId: number) {
    const [sixTime, yoga, wealth, diet, learning] = await Promise.all([
      this.sixTimeRepo.count({ where: { familyId } }),
      this.yogaRepo.count({ where: { familyId } }),
      this.wealthRepo.count({ where: { familyId } }),
      this.dietRepo.count({ where: { familyId } }),
      this.learningRepo.count({ where: { familyId } }),
    ]);

    // 近7日财富收支（供前端折线/柱状图）
    const wealthRows = await this.wealthRepo.find({
      where: { familyId },
      order: { recordDate: 'DESC' },
      take: 100,
    });
    const wealthTrendMap = new Map<string, { income: number; expense: number }>();
    for (const row of wealthRows) {
      const key = row.recordDate;
      const item = wealthTrendMap.get(key) || { income: 0, expense: 0 };
      const amount = Number(row.amount);
      if (row.type === 'income') item.income += amount;
      else item.expense += amount;
      wealthTrendMap.set(key, item);
    }
    const wealthTrend = Array.from(wealthTrendMap.entries())
      .map(([date, v]) => ({ date, ...v }))
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(-7);

    return {
      counters: { sixTime, yoga, wealth, diet, learning },
      wealthTrend,
      practicePie: [
        { name: '六时书', value: sixTime },
        { name: '瑜伽冥想', value: yoga },
        { name: '学习打卡', value: learning },
        { name: '膳食记录', value: diet },
      ],
    };
  }
}
