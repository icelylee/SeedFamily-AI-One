import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { FamilyRole } from '../../common/enums/role.enum';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { JwtPayload } from '../auth/auth.types';
import { CreateMemberDto, UpdateMemberDto } from './dto/member.dto';
import { MemberService } from './member.service';

/**
 * 家庭成员控制器
 */
@Controller('members')
@UseGuards(JwtAuthGuard, FamilyGuard, RolesGuard)
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Get()
  list(@CurrentUser() user: JwtPayload) {
    return this.memberService.list(Number(user.familyId));
  }

  @Post()
  @Roles(FamilyRole.ADMIN)
  create(@CurrentUser() user: JwtPayload, @Body() dto: CreateMemberDto) {
    return this.memberService.create(Number(user.familyId), dto);
  }

  @Patch(':id')
  update(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMemberDto,
  ) {
    return this.memberService.update(Number(user.familyId), id, dto, user.role);
  }

  @Delete(':id')
  @Roles(FamilyRole.ADMIN)
  remove(@CurrentUser() user: JwtPayload, @Param('id', ParseIntPipe) id: number) {
    return this.memberService.remove(Number(user.familyId), id);
  }
}
