import { describe, expect, it, vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { PrismaUserRepository } from './prisma-user.repository.js';
import { UserEmailAlreadyExistsError } from './user.repository.js';

function createRepository(
  create: ReturnType<typeof vi.fn>,
  first: ReturnType<typeof vi.fn> = vi.fn(),
): PrismaUserRepository {
  const prisma = {
    db: { orm: { public: { User: { create, first } } } },
  } as unknown as PrismaService;

  return new PrismaUserRepository(prisma);
}

describe('PrismaUserRepository', () => {
  it('persists the supplied user data', async () => {
    const create = vi.fn().mockResolvedValue(undefined);
    const repository = createRepository(create);
    const input = {
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: 'salt:hash',
    };

    await repository.create(input);

    expect(create).toHaveBeenCalledOnce();
    expect(create).toHaveBeenCalledWith(input);
  });

  it('finds a user by email and returns the matching record', async () => {
    const user = {
      id: 'user-id',
      name: 'Ana',
      email: 'ana@example.com',
      passwordHash: 'salt:hash',
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
      updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    };
    const first = vi.fn().mockResolvedValue(user);
    const repository = createRepository(vi.fn(), first);

    await expect(repository.findByEmail(user.email)).resolves.toEqual(user);
    expect(first).toHaveBeenCalledOnce();
    expect(first).toHaveBeenCalledWith({ email: user.email });
  });

  it('returns null when no user matches the email', async () => {
    const first = vi.fn().mockResolvedValue(null);
    const repository = createRepository(vi.fn(), first);

    await expect(repository.findByEmail('missing@example.com')).resolves.toBeNull();
    expect(first).toHaveBeenCalledWith({ email: 'missing@example.com' });
  });

  it('propagates errors from the user lookup', async () => {
    const databaseError = new Error('database unavailable');
    const first = vi.fn().mockRejectedValue(databaseError);
    const repository = createRepository(vi.fn(), first);

    await expect(repository.findByEmail('ana@example.com')).rejects.toBe(databaseError);
  });

  it('translates unique constraint violations to the repository error', async () => {
    const duplicate = Object.assign(new Error('duplicate key'), {
      sqlState: '23505',
    });
    const repository = createRepository(vi.fn().mockRejectedValue(duplicate));

    await expect(
      repository.create({ name: 'Ana', email: 'ana@example.com', passwordHash: 'hash' }),
    ).rejects.toBeInstanceOf(UserEmailAlreadyExistsError);
  });

  it('propagates other persistence errors', async () => {
    const databaseError = Object.assign(new Error('database unavailable'), {
      sqlState: '08006',
    });
    const repository = createRepository(vi.fn().mockRejectedValue(databaseError));

    await expect(
      repository.create({ name: 'Ana', email: 'ana@example.com', passwordHash: 'hash' }),
    ).rejects.toBe(databaseError);
  });
});
