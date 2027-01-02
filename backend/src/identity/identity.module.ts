import { Module } from '@nestjs/common';
import { IdentityController } from './identity.controller.js';
import { IdentityService } from './identity.service.js';
import { JwtTokenService } from './jwt-token.service.js';
import { JwtAuthGuard } from './jwt-auth.guard.js';
import { PrismaUserRepository } from './prisma-user.repository.js';
import { PrismaSessionRepository } from './prisma-session.repository.js';
import { SESSION_REPOSITORY } from './session.repository.js';
import { USER_REPOSITORY } from './user.repository.js';

@Module({
  controllers: [IdentityController],
  providers: [
    IdentityService,
    JwtTokenService,
    JwtAuthGuard,
    PrismaUserRepository,
    PrismaSessionRepository,
    { provide: USER_REPOSITORY, useExisting: PrismaUserRepository },
    { provide: SESSION_REPOSITORY, useExisting: PrismaSessionRepository },
  ],
  exports: [JwtAuthGuard, JwtTokenService],
})
export class IdentityModule {}
