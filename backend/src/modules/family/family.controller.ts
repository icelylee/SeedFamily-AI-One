import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../auth/auth.types';
import { CreateFamilyDto, JoinFamilyDto } from './dto/family.dto';
import { FamilyService } from './family.service';

/**
 * 家庭控制器
 */
@Controller('families')
@UseGuards(JwtAuthGuard)
export class FamilyController {
  constructor(private readonly familyService: FamilyService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateFamilyDto) {
    return this.familyService.create(user.sub, user.username, dto);
  }

  @Post('join')
  join(@CurrentUser() user: JwtPayload, @Body() dto: JoinFamilyDto) {
    return this.familyService.join(user.sub, user.username, dto);
  }

  @Get('mine')
  mine(@CurrentUser() user: JwtPayload) {
    return this.familyService.listMine(user.sub);
  }
}
