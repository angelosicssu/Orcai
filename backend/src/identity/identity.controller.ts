import { Body, Controller, Post } from '@nestjs/common';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-token.dto.js';
import { IdentityService, type AuthTokensResponse } from './identity.service.js';

@Controller('identity')
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Post('register')
  register(
    @Body() registerUserDto: RegisterUserDto,
  ): Promise<{ name: string; email: string }> {
    return this.identityService.register(registerUserDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto): Promise<AuthTokensResponse> {
    return this.identityService.login(loginDto);
  }

  @Post('refresh')
  refresh(@Body() refreshDto: RefreshTokenDto): Promise<AuthTokensResponse> {
    return this.identityService.refresh(refreshDto);
  }
}
