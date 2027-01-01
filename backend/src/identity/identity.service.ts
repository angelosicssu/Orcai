import { ConflictException, Injectable } from '@nestjs/common';
import { randomBytes, scrypt } from 'node:crypto';
import { RegisterUserDto } from './dto/register-user.dto.js';

interface StoredUser {
  name: string;
  email: string;
  passwordHash: string;
}

interface RegisteredUserResponse {
  name: string;
  email: string;
}

@Injectable()
export class IdentityService {
  private readonly usersByEmail = new Map<string, StoredUser>();
  private readonly pendingRegistrations = new Set<string>();

  async register(
    registerUserDto: RegisterUserDto,
  ): Promise<RegisteredUserResponse> {
    const email = registerUserDto.email;

    if (this.usersByEmail.has(email) || this.pendingRegistrations.has(email)) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    this.pendingRegistrations.add(email);

    try {
      const passwordHash = await this.hashPassword(registerUserDto.password);
      this.usersByEmail.set(email, {
        name: registerUserDto.name,
        email,
        passwordHash,
      });

      return { name: registerUserDto.name, email };
    } finally {
      this.pendingRegistrations.delete(email);
    }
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
