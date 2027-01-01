import { ConflictException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { IdentityService } from './identity.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

function createService(create: ReturnType<typeof vi.fn>): IdentityService {
  const prisma = {
    db: { orm: { public: { User: { create } } } },
  } as unknown as PrismaService;

  return new IdentityService(prisma);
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
    const uniqueViolation = Object.assign(new Error('duplicate key'), {
      sqlState: '23505',
    });
    const create = vi
      .fn()
      .mockResolvedValueOnce(undefined)
      .mockRejectedValueOnce(uniqueViolation);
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
    const databaseError = Object.assign(new Error('database unavailable'), {
      sqlState: '08006',
    });
    const service = createService(vi.fn().mockRejectedValue(databaseError));

    await expect(
      service.register({
        name: 'Ana',
        email: 'ana@example.com',
        password: 'senha-forte-123',
      }),
    ).rejects.toBe(databaseError);
  });
});
