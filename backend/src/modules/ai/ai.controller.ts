import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FamilyGuard } from '../../common/guards/family.guard';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { JwtPayload } from '../auth/auth.types';
import { AiService } from './ai.service';
import { AiChatDto, GenerateFamilyPlanDto } from './dto/ai.dto';

/**
 * AI 控制器
 * 用途：对话助手、家庭方案、每日复盘查询
 */
@Controller('ai')
@UseGuards(JwtAuthGuard, FamilyGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  chat(@CurrentUser() user: JwtPayload, @Body() dto: AiChatDto) {
    return this.aiService.chat(Number(user.familyId), user.sub, dto);
  }

  @Get('conversations')
  conversations(@CurrentUser() user: JwtPayload) {
    return this.aiService.listConversations(Number(user.familyId), user.sub);
  }

  @Get('conversations/:id/messages')
  messages(
    @CurrentUser() user: JwtPayload,
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.aiService.listMessages(Number(user.familyId), id);
  }

  @Post('family-plans/generate')
  generatePlan(@CurrentUser() user: JwtPayload, @Body() dto: GenerateFamilyPlanDto) {
    return this.aiService.generateFamilyPlan(Number(user.familyId), user.sub, dto);
  }

  @Get('family-plans')
  plans(@CurrentUser() user: JwtPayload) {
    return this.aiService.listPlans(Number(user.familyId));
  }

  @Get('daily-reviews')
  reviews(@CurrentUser() user: JwtPayload) {
    return this.aiService.listDailyReviews(Number(user.familyId));
  }
}
