import { Module } from '@nestjs/common';
import { IdentityController } from './identity.controller.js';
import { IdentityService } from './identity.service.js';
import { PrismaUserRepository } from './prisma-user.repository.js';
import { USER_REPOSITORY } from './user.repository.js';

@Module({
  controllers: [IdentityController],
  providers: [
    IdentityService,
    PrismaUserRepository,
    { provide: USER_REPOSITORY, useExisting: PrismaUserRepository },
  ],
})
export class IdentityModule {}
