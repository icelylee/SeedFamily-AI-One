import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../auth/auth.types';
import { CreateReminderDto, QueryReminderDto, UpdateReminderDto } from './dto/reminder.dto';
import { ReminderService } from './reminder.service';

/**
 * 定时提醒任务 CRUD 模板 - 控制器
 */
@Controller('reminders')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class ReminderController {
  constructor(private readonly service: ReminderService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateReminderDto) {
    return this.service.create(Number(user.familyId), user.sub, dto);
  }

  @Get()
  list(@CurrentUser() user: JwtPayload, @Query() query: QueryReminderDto) {
    return this.service.findPage(Number(user.familyId), query);
  }

  @Get(':id')
  detail(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(Number(user.familyId), id);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateReminderDto,
  ) {
    return this.service.update(Number(user.familyId), id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(Number(user.familyId), id);
  }
}
