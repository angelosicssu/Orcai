import { UnauthorizedException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { JwtTokenService } from './jwt-token.service.js';

describe('JwtTokenService', () => {
  process.env['JWT_SECRET'] ??= 'jwt-unit-test-secret-with-at-least-32-bytes';
  const tokens = new JwtTokenService();

  it('signs HS256 access tokens that expire after 15 minutes', () => {
    const token = tokens.signAccessToken(
      { id: 'user-id', email: 'ana@example.com' },
      1_800_000_000,
    );
    const claims = tokens.verifyAccessToken(token, 1_800_000_000);

    expect(claims).toMatchObject({
      sub: 'user-id',
      email: 'ana@example.com',
      iat: 1_800_000_000,
      exp: 1_800_000_900,
      iss: 'orcai-api',
    });
  });

  it('rejects an expired token', () => {
    const token = tokens.signAccessToken(
      { id: 'user-id', email: 'ana@example.com' },
      1_800_000_000,
    );

    expect(() => tokens.verifyAccessToken(token, 1_800_000_900)).toThrow(
      UnauthorizedException,
    );
  });

  it('rejects a token whose signature was changed', () => {
    const token = tokens.signAccessToken({ id: 'user-id', email: 'ana@example.com' });
    const changed = `${token.slice(0, -1)}${token.endsWith('a') ? 'b' : 'a'}`;

    expect(() => tokens.verifyAccessToken(changed)).toThrow(UnauthorizedException);
  });

  it('rejects malformed tokens', () => {
    expect(() => tokens.verifyAccessToken('not-a-jwt')).toThrow(UnauthorizedException);
  });
});
