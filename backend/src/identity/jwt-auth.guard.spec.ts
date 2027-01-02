import { UnauthorizedException, type ExecutionContext } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import { JwtTokenService } from './jwt-token.service.js';

describe('JwtAuthGuard', () => {
  process.env['JWT_SECRET'] ??= 'jwt-guard-test-secret-with-at-least-32-bytes';
  const tokens = new JwtTokenService();
  const guard = new JwtAuthGuard(tokens);

  function contextFor(authorization?: string): {
    context: ExecutionContext;
    request: { headers: { authorization?: string }; user?: { sub: string; email: string } };
  } {
    const request: {
      headers: { authorization?: string };
      user?: { sub: string; email: string };
    } = { headers: { authorization } };
    const context = {
      switchToHttp: () => ({ getRequest: () => request }),
    } as ExecutionContext;
    return { context, request };
  }

  it('attaches verified user claims to the request', () => {
    const token = tokens.signAccessToken({ id: 'user-id', email: 'ana@example.com' });
    const { context, request } = contextFor(`Bearer ${token}`);

    expect(guard.canActivate(context)).toBe(true);
    expect(request.user).toEqual({ sub: 'user-id', email: 'ana@example.com' });
  });

  it('rejects a request without a bearer token', () => {
    const { context } = contextFor();

    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });

  it('rejects a malformed bearer token', () => {
    const { context } = contextFor('Bearer invalid');

    expect(() => guard.canActivate(context)).toThrow(UnauthorizedException);
  });
});
