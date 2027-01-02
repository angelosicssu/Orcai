import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { randomBytes, scrypt } from 'node:crypto';
import { RegisterUserDto } from './dto/register-user.dto.js';
import {
  USER_REPOSITORY,
  UserEmailAlreadyExistsError,
  type UserRepository,
} from './user.repository.js';

interface RegisteredUserResponse {
  name: string;
  email: string;
}

@Injectable()
export class IdentityService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
  ) {}

  async register(
    registerUserDto: RegisterUserDto,
  ): Promise<RegisteredUserResponse> {
    const email = registerUserDto.email;
    const passwordHash = await this.hashPassword(registerUserDto.password);

    try {
      await this.users.create({
        name: registerUserDto.name,
        email,
        passwordHash,
      });
    } catch (error) {
      if (error instanceof UserEmailAlreadyExistsError) {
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