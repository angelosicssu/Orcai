import { Body, Controller, Post } from '@nestjs/common';
import { RegisterUserDto } from './dto/register-user.dto.js';
import { IdentityService } from './identity.service.js';

@Controller('identity')
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Post('register')
  register(
    @Body() registerUserDto: RegisterUserDto,
  ): Promise<{ name: string; email: string }> {
    return this.identityService.register(registerUserDto);
  }
}
