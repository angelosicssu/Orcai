import {
  CanActivate,
  Injectable,
  UnauthorizedException,
  type ExecutionContext,
} from '@nestjs/common';
import { JwtTokenService } from './jwt-token.service.js';

interface AuthenticatedRequest {
  headers: { authorization?: string };
  user?: { sub: string; email: string };
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly tokens: JwtTokenService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const match = /^Bearer ([A-Za-z0-9_.-]+)$/.exec(request.headers.authorization ?? '');
    if (!match) throw new UnauthorizedException('Token de acesso inválido ou expirado.');

    const claims = this.tokens.verifyAccessToken(match[1]!);
    request.user = { sub: claims.sub, email: claims.email };
    return true;
  }
}
