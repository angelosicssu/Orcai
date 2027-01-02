import { IsString, MaxLength, MinLength } from 'class-validator';

export class RefreshTokenDto {
  @IsString()
  @MinLength(43)
  @MaxLength(128)
  refreshToken!: string;
}
