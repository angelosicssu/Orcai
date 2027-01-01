import { ConflictException, Injectable } from '@nestjs/common';
import { randomBytes, scrypt } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { RegisterUserDto } from './dto/register-user.dto.js';

interface RegisteredUserResponse {
  name: string;
  email: string;
}

@Injectable()
export class IdentityService {
  constructor(private readonly prisma: PrismaService) {}

  async register(
    registerUserDto: RegisterUserDto,
  ): Promise<RegisteredUserResponse> {
    const email = registerUserDto.email;
    const passwordHash = await this.hashPassword(registerUserDto.password);

    try {
      await this.prisma.db.orm.public.User.create({
        name: registerUserDto.name,
        email,
        passwordHash,
      });
    } catch (error) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'sqlState' in error &&
        error.sqlState === '23505'
      ) {
        throw new ConflictException('Este e-mail já está cadastrado.');
      }

      throw error;
    }

    return { name: registerUserDto.name, email };
  }

  private hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16).toString('hex');

    return new Promise((resolve, reject) => {
      scrypt(password, salt, 64, (error, derivedKey) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(`${salt}:${derivedKey.toString('hex')}`);
      });
    });
  }
}
