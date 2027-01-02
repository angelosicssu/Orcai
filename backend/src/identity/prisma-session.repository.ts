import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  NewRefreshToken,
  RotatedRefreshToken,
  SessionRepository,
} from './session.repository.js';

@Injectable()
export class PrismaSessionRepository implements SessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createRefreshToken(token: NewRefreshToken): Promise<void> {
    await this.prisma.db.orm.public.RefreshToken.create(token);
  }

  rotateRefreshToken(
    tokenHash: string,
    replacementTokenHash: string,
    replacementExpiresAt: Date,
    now: Date,
  ): Promise<RotatedRefreshToken | null> {
    return this.prisma.db.transaction(async (tx) => {
      const current = await tx.orm.public.RefreshToken.where({ tokenHash })
        .forUpdate()
        .first();

      if (!current) return null;

      if (current.revokedAt || current.expiresAt <= now) {
        await tx.orm.public.RefreshToken.where({ familyId: current.familyId }).updateAll({
          revokedAt: now,
        });
        return null;
      }

      await tx.orm.public.RefreshToken.where({ id: current.id }).updateFirst({
        revokedAt: now,
      });
      await tx.orm.public.RefreshToken.create({
        userId: current.userId,
        familyId: current.familyId,
        tokenHash: replacementTokenHash,
        expiresAt: replacementExpiresAt,
      });

      return { userId: current.userId, familyId: current.familyId };
    });
  }
}
