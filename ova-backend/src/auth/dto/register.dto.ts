// src/auth/dto/register.dto.ts
// DTO para el registro de nuevos usuarios
// class-validator valida automáticamente los campos en el controlador

import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator'

export class RegisterDto {
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  @MaxLength(80, { message: 'El nombre no puede superar 80 caracteres' })
  nombre: string

  @IsEmail({}, { message: 'El email no tiene un formato válido' })
  email: string

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @MaxLength(50, { message: 'La contraseña no puede superar 50 caracteres' })
  password: string
}
