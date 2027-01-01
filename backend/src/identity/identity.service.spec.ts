import { ConflictException } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { IdentityService } from './identity.service.js';

describe('IdentityService', () => {
  it('registers a user and returns only public fields', async () => {
    const service = new IdentityService();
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
  });

  it('rejects a second registration with the same email', async () => {
    const service = new IdentityService();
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
});
