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
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { FamilyGuard } from '../../../common/guards/family.guard';
import { JwtAuthGuard } from '../../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../../auth/auth.types';
import { CreateParentingDto, QueryParentingDto, UpdateParentingDto } from './dto/parenting.dto';
import { ParentingService } from './parenting.service';

/**
 * 亲子记录 CRUD 模板 - 控制器
 */
@Controller('parenting')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class ParentingController {
  constructor(private readonly service: ParentingService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateParentingDto) {
    return this.service.create(Number(user.familyId), user.sub, dto);
  }

  @Get()
  list(@CurrentUser() user: JwtPayload, @Query() query: QueryParentingDto) {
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
    @Body() dto: UpdateParentingDto,
  ) {
    return this.service.update(Number(user.familyId), id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(Number(user.familyId), id);
  }
}
