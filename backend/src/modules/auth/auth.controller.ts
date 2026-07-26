import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { AuthService } from './auth.service';
import { JwtPayload } from './auth.types';
import { LoginDto, RegisterDto, SwitchFamilyDto } from './dto/auth.dto';

/**
 * 认证控制器
 * 用途：注册、登录、切换家庭上下文
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('switch-family')
  @UseGuards(JwtAuthGuard)
  switchFamily(@CurrentUser() user: JwtPayload, @Body() dto: SwitchFamilyDto) {
    return this.authService.switchFamily(user.sub, Number(dto.familyId));
  }
}
