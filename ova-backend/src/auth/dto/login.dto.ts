// src/auth/dto/login.dto.ts
// DTO para el login de usuarios

import { IsEmail, IsString, MinLength } from 'class-validator'

export class LoginDto {
  @IsEmail({}, { message: 'El email no tiene un formato válido' })
  email: string

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string
}
