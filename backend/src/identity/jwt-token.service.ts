import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHmac, timingSafeEqual } from 'node:crypto';

export interface AccessTokenClaims {
  sub: string;
  email: string;
  iat: number;
  exp: number;
  iss: 'orcai-api';
}

const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
const JWT_ISSUER = 'orcai-api';

@Injectable()
export class JwtTokenService {
  private readonly secret: Buffer;

  constructor() {
    const secret = process.env['JWT_SECRET'];
    if (!secret || Buffer.byteLength(secret, 'utf8') < 32) {
      throw new Error('JWT_SECRET precisa ter pelo menos 32 bytes.');
    }
    this.secret = Buffer.from(secret, 'utf8');
  }

  signAccessToken(
    user: { id: string; email: string },
    nowSeconds = this.now(),
  ): string {
    const header = this.encode({ alg: 'HS256', typ: 'JWT' });
    const payload = this.encode({
      sub: user.id,
      email: user.email,
      iat: nowSeconds,
      exp: nowSeconds + ACCESS_TOKEN_TTL_SECONDS,
      iss: JWT_ISSUER,
    });
    const input = `${header}.${payload}`;
    return `${input}.${this.sign(input).toString('base64url')}`;
  }

  verifyAccessToken(token: string, nowSeconds = this.now()): AccessTokenClaims {
    const parts = token.split('.');
    if (parts.length !== 3) throw this.invalidToken();
    const [encodedHeader, encodedPayload, encodedSignature] = parts;

    try {
      const header = JSON.parse(
        Buffer.from(encodedHeader!, 'base64url').toString('utf8'),
      ) as { alg?: unknown; typ?: unknown };
      if (header.alg !== 'HS256' || header.typ !== 'JWT') throw this.invalidToken();

      const suppliedSignature = Buffer.from(encodedSignature!, 'base64url');
      const expectedSignature = this.sign(`${encodedHeader}.${encodedPayload}`);
      if (
        suppliedSignature.length !== expectedSignature.length ||
        !timingSafeEqual(suppliedSignature, expectedSignature)
      ) {
        throw this.invalidToken();
      }

      const claims = JSON.parse(
        Buffer.from(encodedPayload!, 'base64url').toString('utf8'),
      ) as Partial<AccessTokenClaims>;
      if (
        typeof claims.sub !== 'string' ||
        claims.sub.length === 0 ||
        typeof claims.email !== 'string' ||
        typeof claims.iat !== 'number' ||
        typeof claims.exp !== 'number' ||
        claims.iss !== JWT_ISSUER ||
        claims.exp <= nowSeconds ||
        claims.iat > nowSeconds + 60
      ) {
        throw this.invalidToken();
      }

      return claims as AccessTokenClaims;
    } catch {
      throw this.invalidToken();
    }
  }

  private sign(value: string): Buffer {
    return createHmac('sha256', this.secret).update(value).digest();
  }

  private encode(value: object): string {
    return Buffer.from(JSON.stringify(value)).toString('base64url');
  }

  private now(): number {
    return Math.floor(Date.now() / 1000);
  }

  private invalidToken(): UnauthorizedException {
    return new UnauthorizedException('Token de acesso inválido ou expirado.');
  }
}
