import { Controller, Get, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { FamilyRole } from '../../common/enums/role.enum';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { JwtPayload } from '../auth/auth.types';
import { ExportService } from './export.service';

/**
 * 导出控制器
 * 用途：家庭管理员导出 Excel
 */
@Controller('export')
@UseGuards(JwtAuthGuard, FamilyGuard, RolesGuard)
export class ExportController {
  constructor(private readonly exportService: ExportService) {}

  @Get('family.xlsx')
  @Roles(FamilyRole.ADMIN)
  async exportFamily(@CurrentUser() user: JwtPayload, @Res() res: Response) {
    const buffer = await this.exportService.exportFamilyWorkbook(Number(user.familyId));
    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=seed-family-${user.familyId}.xlsx`,
    );
    res.send(buffer);
  }
}
