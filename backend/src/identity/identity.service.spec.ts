import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { scryptSync } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { IdentityService } from './identity.service.js';
import { JwtTokenService } from './jwt-token.service.js';
import {
  UserEmailAlreadyExistsError,
  type UserRepository,
} from './user.repository.js';
import type { SessionRepository } from './session.repository.js';

function createService(
  create: ReturnType<typeof vi.fn> = vi.fn(),
  findByEmail: ReturnType<typeof vi.fn> = vi.fn(),
  sessionOverrides: Partial<SessionRepository> = {},
  findById: ReturnType<typeof vi.fn> = vi.fn(),
): IdentityService {
  const users = { create, findByEmail, findById } as unknown as UserRepository;
  const sessions = {
    createRefreshToken: vi.fn().mockResolvedValue(undefined),
    rotateRefreshToken: vi.fn().mockResolvedValue(null),
    ...sessionOverrides,
  };
  process.env['JWT_SECRET'] ??= 'test-only-secret-of-at-least-32-bytes';

  return new IdentityService(
    users,
    sessions as SessionRepository,
    new JwtTokenService(),
  );
}

describe('IdentityService', () => {
  it('registers a user and returns only public fields', async () => {
    const create = vi.fn().mockResolvedValue(undefined);
    const service = createService(create);
    const password = 'senha-forte-123';

    const result = await service.register({
      name: 'Ana',
      email: 'ana@example.com',
      password,
    } satisfies RegisterUserDto);

    expect(result).toEqual({ name: 'Ana', email: 'ana@example.com' });
    expect(Object.keys(result).sort()).toEqual(['email', 'name']);
    expect(JSON.stringify(result)).not.toContain(password);
    expect(JSON.stringify(result)).not.toMatch(/[a-f0-9]{32}:[a-f0-9]{128}/);
    expect(create).toHaveBeenCalledOnce();
    const storedUser = create.mock.calls[0]?.[0] as {
      name: string;
      email: string;
      passwordHash: string;
    };
    expect(storedUser).toMatchObject({ name: 'Ana', email: 'ana@example.com' });
    expect(storedUser.passwordHash).not.toBe(password);
    expect(storedUser.passwordHash).toMatch(/^[a-f0-9]{32}:[a-f0-9]{128}$/);
  });

  it('rejects a second registration with the same email', async () => {
    const create = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(new UserEmailAlreadyExistsError());
    const service = createService(create);
    const user = {
      name: 'Ana',
      email: 'ana@example.com',
      password: 'senha-forte-123',
    } satisfies RegisterUserDto;

    await service.register(user);

    const duplicateAttempt = service.register(user);

    await expect(duplicateAttempt).rejects.toBeInstanceOf(ConflictException);
    await expect(duplicateAttempt).rejects.toMatchObject({
      status: 409,
      message: 'Este e-mail já está cadastrado.',
    });
  });

  it('propagates database errors that are not unique violations', async () => {
    const databaseError = new Error('database unavailable');
    const service = createService(vi.fn().mockRejectedValue(databaseError));

    await expect(
      service.register({
        name: 'Ana',
        email: 'ana@example.com',
        password: 'senha-forte-123',
      }),
    ).rejects.toBe(databaseError);
  });

  it('authenticates a user with the matching password', async () => {
    const password = 'senha-forte-123';
    const salt = '0123456789abcdef0123456789abcdef';
    const user = {
      id: 'user-id',
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: `${salt}:${scryptSync(password, salt, 64).toString('hex')}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const findByEmail = vi.fn().mockResolvedValue(user);
    const service = createService(vi.fn(), findByEmail);

    await expect(
      service.login({ email: user.email, password } satisfies LoginDto),
    ).resolves.toMatchObject({
      tokenType: 'Bearer',
      expiresIn: 900,
      refreshExpiresIn: 604800,
    });
    expect(findByEmail).toHaveBeenCalledWith(user.email);
  });

  it('stores only a hash of a new refresh token on login', async () => {
    const password = 'senha-forte-123';
    const salt = '0123456789abcdef0123456789abcdef';
    const findByEmail = vi.fn().mockResolvedValue({
      id: 'user-id',
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: `${salt}:${scryptSync(password, salt, 64).toString('hex')}`,
    });
    const createRefreshToken = vi.fn().mockResolvedValue(undefined);
    const service = createService(vi.fn(), findByEmail, { createRefreshToken });

    const result = await service.login({ email: 'ana@example.com', password });
    const stored = createRefreshToken.mock.calls[0]?.[0] as {
      tokenHash: string;
      expiresAt: Date;
    };

    expect(result.refreshToken).not.toBe(stored.tokenHash);
    expect(stored.tokenHash).toMatch(/^[a-f0-9]{64}$/);
    expect(stored.expiresAt.getTime()).toBeGreaterThan(Date.now() + 6 * 24 * 60 * 60 * 1000);
  });

  it('rotates a refresh token and issues a new access and refresh token', async () => {
    const findById = vi.fn().mockResolvedValue({
      id: 'user-id',
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: 'not-used',
    });
    const rotateRefreshToken = vi.fn().mockResolvedValue({
      userId: 'user-id',
      familyId: 'family-id',
    });
    const service = createService(vi.fn(), vi.fn(), { rotateRefreshToken }, findById);

    const result = await service.refresh({
      refreshToken: 'a'.repeat(43),
    } satisfies RefreshTokenDto);

    expect(result).toMatchObject({
      tokenType: 'Bearer',
      expiresIn: 900,
      refreshExpiresIn: 604800,
    });
    expect(result.refreshToken).not.toBe('a'.repeat(43));
    expect(rotateRefreshToken).toHaveBeenCalledOnce();
    expect(rotateRefreshToken.mock.calls[0]?.[0]).toMatch(/^[a-f0-9]{64}$/);
  });

  it('rejects an invalid refresh token', async () => {
    const service = createService();

    await expect(
      service.refresh({ refreshToken: 'a'.repeat(43) }),
    ).rejects.toMatchObject({ status: 401 });
  });

  it.each([
    ['wrong password', 'senha-errada-123'],
    ['missing user', 'senha-forte-123'],
  ])('rejects login with %s', async (scenario, password) => {
    const correctPassword = 'senha-forte-123';
    const salt = '0123456789abcdef0123456789abcdef';
    const user = {
      id: 'user-id',
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: `${salt}:${scryptSync(correctPassword, salt, 64).toString('hex')}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const findByEmail = vi
      .fn()
      .mockResolvedValue(scenario === 'missing user' ? null : user);
    const service = createService(vi.fn(), findByEmail);

    await expect(
      service.login({ email: user.email, password } satisfies LoginDto),
    ).rejects.toMatchObject({
      status: 401,
      message: 'E-mail ou senha inválidos.',
    });
  });

  it('rejects a malformed stored password hash', async () => {
    const findByEmail = vi.fn().mockResolvedValue({
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: 'malformed',
    });
    const service = createService(vi.fn(), findByEmail);

    await expect(
      service.login({ email: 'ana@example.com', password: 'senha-forte-123' }),
    ).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
