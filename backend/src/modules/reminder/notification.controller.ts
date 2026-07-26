import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../auth/auth.types';
import { NotificationEntity } from './notification.entity';

/**
 * 站内消息控制器
 * 用途：查看与标记提醒/复盘消息
 */
@Controller('notifications')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class NotificationController {
  constructor(
    @InjectRepository(NotificationEntity)
    private readonly noticeRepo: Repository<NotificationEntity>,
  ) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.noticeRepo.find({
      where: { familyId: Number(user.familyId), userId: user.sub },
      order: { id: 'DESC' },
      take: 100,
    });
  }

  @Patch(':id/read')
  async markRead(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
  ) {
    const row = await this.noticeRepo.findOne({
      where: { id, userId: user.sub, familyId: Number(user.familyId) },
    });
    if (!row) return false;
    row.isRead = 1;
    await this.noticeRepo.save(row);
    return true;
  }
}
