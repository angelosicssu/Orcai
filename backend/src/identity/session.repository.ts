export const SESSION_REPOSITORY = Symbol('SESSION_REPOSITORY');

export interface NewRefreshToken {
  userId: string;
  familyId: string;
  tokenHash: string;
  expiresAt: Date;
}

export interface RotatedRefreshToken {
  userId: string;
  familyId: string;
}

export interface SessionRepository {
  createRefreshToken(token: NewRefreshToken): Promise<void>;
  rotateRefreshToken(
    tokenHash: string,
    replacementTokenHash: string,
    replacementExpiresAt: Date,
    now: Date,
  ): Promise<RotatedRefreshToken | null>;
}
