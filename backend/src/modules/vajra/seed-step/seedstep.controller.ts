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
import { CreateSeedStepDto, QuerySeedStepDto, UpdateSeedStepDto } from './dto/seedstep.dto';
import { SeedStepService } from './seedstep.service';

/**
 * 种子四步骤规划 CRUD 模板 - 控制器
 */
@Controller('seed-steps')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class SeedStepController {
  constructor(private readonly service: SeedStepService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateSeedStepDto) {
    return this.service.create(Number(user.familyId), user.sub, dto);
  }

  @Get()
  list(@CurrentUser() user: JwtPayload, @Query() query: QuerySeedStepDto) {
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
    @Body() dto: UpdateSeedStepDto,
  ) {
    return this.service.update(Number(user.familyId), id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(Number(user.familyId), id);
  }
}
