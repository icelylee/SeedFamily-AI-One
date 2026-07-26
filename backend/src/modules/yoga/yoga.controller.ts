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
import { CreateYogaDto, QueryYogaDto, UpdateYogaDto } from './dto/yoga.dto';
import { YogaService } from './yoga.service';

/**
 * 瑜伽冥想打卡 CRUD 模板 - 控制器
 */
@Controller('yoga-checkins')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class YogaController {
  constructor(private readonly service: YogaService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateYogaDto) {
    return this.service.create(Number(user.familyId), user.sub, dto);
  }

  @Get()
  list(@CurrentUser() user: JwtPayload, @Query() query: QueryYogaDto) {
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
    @Body() dto: UpdateYogaDto,
  ) {
    return this.service.update(Number(user.familyId), id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(Number(user.familyId), id);
  }
}
