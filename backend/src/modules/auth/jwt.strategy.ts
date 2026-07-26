import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from './auth.types';

/**
 * JWT 策略
 * 用途：从 Authorization Bearer 解析并注入 request.user
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('JWT_SECRET', 'seed_family_change_me_in_production'),
    });
  }

  validate(payload: JwtPayload): JwtPayload {
    return {
      sub: Number(payload.sub),
      username: payload.username,
      familyId: payload.familyId !== null && payload.familyId !== undefined
        ? Number(payload.familyId)
        : null,
      memberId: payload.memberId !== null && payload.memberId !== undefined
        ? Number(payload.memberId)
        : null,
      role: payload.role,
    };
  }
}
