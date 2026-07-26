import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as ExcelJS from 'exceljs';
import { Repository } from 'typeorm';
import { WealthRecordEntity } from '../ledger/wealth/wealth.entity';
import { SixTimeRecordEntity } from '../vajra/six-time/six-time.entity';
import { YogaCheckinEntity } from '../yoga/yoga.entity';

/**
 * Excel 导出服务
 * 用途：按家庭导出核心台账，供管理员下载
 */
@Injectable()
export class ExportService {
  constructor(
    @InjectRepository(WealthRecordEntity)
    private readonly wealthRepo: Repository<WealthRecordEntity>,
    @InjectRepository(SixTimeRecordEntity)
    private readonly sixTimeRepo: Repository<SixTimeRecordEntity>,
    @InjectRepository(YogaCheckinEntity)
    private readonly yogaRepo: Repository<YogaCheckinEntity>,
  ) {}

  async exportFamilyWorkbook(familyId: number): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = 'SeedFamily-AI-One';

    const wealthSheet = workbook.addWorksheet('财富记账');
    wealthSheet.columns = [
      { header: '日期', key: 'recordDate', width: 14 },
      { header: '类型', key: 'type', width: 10 },
      { header: '分类', key: 'category', width: 14 },
      { header: '金额', key: 'amount', width: 12 },
      { header: '标题', key: 'title', width: 24 },
    ];
    const wealthRows = await this.wealthRepo.find({ where: { familyId } });
    wealthRows.forEach((r) =>
      wealthSheet.addRow({
        recordDate: r.recordDate,
        type: r.type,
        category: r.category,
        amount: r.amount,
        title: r.title,
      }),
    );

    const sixSheet = workbook.addWorksheet('六时书');
    sixSheet.columns = [
      { header: '日期', key: 'recordDate', width: 14 },
      { header: '时段', key: 'timeSlot', width: 12 },
      { header: '内容', key: 'content', width: 40 },
      { header: '情绪', key: 'mood', width: 12 },
    ];
    const sixRows = await this.sixTimeRepo.find({ where: { familyId } });
    sixRows.forEach((r) =>
      sixSheet.addRow({
        recordDate: r.recordDate,
        timeSlot: r.timeSlot,
        content: r.content,
        mood: r.mood,
      }),
    );

    const yogaSheet = workbook.addWorksheet('瑜伽冥想');
    yogaSheet.columns = [
      { header: '日期', key: 'checkinDate', width: 14 },
      { header: '类型', key: 'practiceType', width: 16 },
      { header: '时长(分钟)', key: 'durationMinutes', width: 12 },
      { header: '感受', key: 'feeling', width: 24 },
    ];
    const yogaRows = await this.yogaRepo.find({ where: { familyId } });
    yogaRows.forEach((r) =>
      yogaSheet.addRow({
        checkinDate: r.checkinDate,
        practiceType: r.practiceType,
        durationMinutes: r.durationMinutes,
        feeling: r.feeling,
      }),
    );

    const arrayBuffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(arrayBuffer);
  }
}
