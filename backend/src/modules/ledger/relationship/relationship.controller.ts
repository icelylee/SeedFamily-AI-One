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
import { CreateRelationshipDto, QueryRelationshipDto, UpdateRelationshipDto } from './dto/relationship.dto';
import { RelationshipService } from './relationship.service';

/**
 * 人际关系记录 CRUD 模板 - 控制器
 */
@Controller('relationships')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class RelationshipController {
  constructor(private readonly service: RelationshipService) {}

  @Post()
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateRelationshipDto) {
    return this.service.create(Number(user.familyId), user.sub, dto);
  }

  @Get()
  list(@CurrentUser() user: JwtPayload, @Query() query: QueryRelationshipDto) {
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
    @Body() dto: UpdateRelationshipDto,
  ) {
    return this.service.update(Number(user.familyId), id, dto);
  }

  @Delete(':id')
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.service.remove(Number(user.familyId), id);
  }
}
