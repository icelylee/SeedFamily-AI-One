import { Controller, Get, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../auth/auth.types';
import { DashboardService } from './dashboard.service';

/**
 * 仪表盘控制器
 */
@Controller('dashboard')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('overview')
  overview(@CurrentUser() user: JwtPayload) {
    return this.dashboardService.overview(Number(user.familyId));
  }
}
