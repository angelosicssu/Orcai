import {
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import {
  createHash,
  randomBytes,
  randomUUID,
  scrypt,
  timingSafeEqual,
} from 'node:crypto';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { JwtTokenService } from './jwt-token.service.js';
import {
  SESSION_REPOSITORY,
  type SessionRepository,
} from './session.repository.js';
import {
  USER_REPOSITORY,
  UserEmailAlreadyExistsError,
  type UserRepository,
} from './user.repository.js';

interface RegisteredUserResponse {
  name: string;
  email: string;
}

export interface AuthTokensResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: 'Bearer';
  expiresIn: 900;
  refreshExpiresIn: 604800;
}

const REFRESH_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

@Injectable()
export class IdentityService {
  constructor(
    @Inject(USER_REPOSITORY) private readonly users: UserRepository,
    @Inject(SESSION_REPOSITORY) private readonly sessions: SessionRepository,
    private readonly tokens: JwtTokenService,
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

  async login(loginDto: LoginDto): Promise<AuthTokensResponse> {
    const user = await this.users.findByEmail(loginDto.email);
    const passwordMatches = await this.verifyPassword(
      loginDto.password,
      user?.passwordHash,
    );

    if (!user || !passwordMatches) {
      throw new UnauthorizedException('E-mail ou senha inválidos.');
    }

    return this.createSession(user);
  }

  async refresh(refreshDto: RefreshTokenDto): Promise<AuthTokensResponse> {
    const replacement = this.createOpaqueRefreshToken();
    const now = new Date();
    const rotated = await this.sessions.rotateRefreshToken(
      this.hashRefreshToken(refreshDto.refreshToken),
      this.hashRefreshToken(replacement),
      new Date(now.getTime() + REFRESH_TOKEN_TTL_MS),
      now,
    );

    if (!rotated) {
      throw new UnauthorizedException('Refresh token inválido ou expirado.');
    }

    const user = await this.users.findById(rotated.userId);
    if (!user) {
      throw new UnauthorizedException('Refresh token inválido ou expirado.');
    }

    return this.createTokenResponse(user, replacement);
  }

  private async createSession(user: {
    id: string;
    email: string;
  }): Promise<AuthTokensResponse> {
    const refreshToken = this.createOpaqueRefreshToken();
    await this.sessions.createRefreshToken({
      userId: user.id,
      familyId: randomUUID(),
      tokenHash: this.hashRefreshToken(refreshToken),
      expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
    });
    return this.createTokenResponse(user, refreshToken);
  }

  private createTokenResponse(
    user: { id: string; email: string },
    refreshToken: string,
  ): AuthTokensResponse {
    return {
      accessToken: this.tokens.signAccessToken(user),
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: 900,
      refreshExpiresIn: 604800,
    };
  }

  private createOpaqueRefreshToken(): string {
    return randomBytes(32).toString('base64url');
  }

  private hashRefreshToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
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

  private verifyPassword(
    password: string,
    storedHash?: string,
  ): Promise<boolean> {
    const [salt, hash, extra] = storedHash?.split(':') ?? [];
    const validHash =
      salt !== undefined &&
      hash !== undefined &&
      extra === undefined &&
      /^[a-f0-9]{32}$/.test(salt) &&
      /^[a-f0-9]{128}$/.test(hash);

    return new Promise((resolve, reject) => {
      scrypt(
        password,
        validHash ? salt : 'invalid-user-password-salt',
        64,
        (error, derivedKey) => {
          if (error) {
            reject(error);
            return;
          }

          if (!validHash) {
            resolve(false);
            return;
          }

          resolve(timingSafeEqual(derivedKey, Buffer.from(hash, 'hex')));
        },
      );
    });
  }
}
