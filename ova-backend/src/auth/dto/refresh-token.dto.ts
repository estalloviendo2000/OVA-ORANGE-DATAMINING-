// src/auth/dto/refresh-token.dto.ts
// DTO para el endpoint de refresco de token

import { IsString, IsNotEmpty } from 'class-validator'

export class RefreshTokenDto {
  @IsString()
  @IsNotEmpty({ message: 'El refresh token es requerido' })
  refreshToken: string
}
