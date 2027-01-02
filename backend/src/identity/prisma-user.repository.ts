import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import {
  UserEmailAlreadyExistsError,
  type CreateUserInput,
  type UserRecord,
  type UserRepository,
} from './user.repository.js';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateUserInput): Promise<void> {
    try {
      await this.prisma.db.orm.public.User.create(input);
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'sqlState' in error &&
        error.sqlState === '23505'
      ) {
        throw new UserEmailAlreadyExistsError();
      }

      throw error;
    }
  }

  findByEmail(email: string): Promise<UserRecord | null> {
    return this.prisma.db.orm.public.User.first({ email });
  }

  findById(id: string): Promise<UserRecord | null> {
    return this.prisma.db.orm.public.User.first({ id });
  }
}
