// src/auth/auth.service.ts
// Servicio de autenticación
// Maneja registro, login y generación/renovación de tokens JWT

import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
} from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import * as bcrypt from 'bcrypt'
import { UsersService } from '../users/users.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /**
   * Registrar un nuevo usuario
   * Verifica que el email no esté en uso y hashea la contraseña con bcrypt
   */
  async register(dto: RegisterDto) {
    // Verificar si el email ya está registrado
    const usuarioExistente = await this.usersService.findByEmail(dto.email)
    if (usuarioExistente) {
      throw new BadRequestException('El email ya está registrado')
    }

    // Hashear la contraseña con bcrypt (12 rondas de sal)
    const passwordHasheado = await bcrypt.hash(dto.password, 12)

    // Crear el usuario en la base de datos
    const usuario = await this.usersService.create({
      nombre: dto.nombre,
      email: dto.email,
      password: passwordHasheado,
    })

    // Generar tokens JWT para el nuevo usuario
    const tokens = await this.generarTokens(
      usuario._id.toString(),
      usuario.email,
      usuario.rol,
    )

    return {
      ...tokens,
      user: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        fechaRegistro: usuario.fechaRegistro,
      },
    }
  }

  /**
   * Login de usuario
   * Verifica email, password y devuelve tokens JWT
   */
  async login(dto: LoginDto) {
    // Buscar el usuario por email
    const usuario = await this.usersService.findByEmail(dto.email)
    if (!usuario) {
      // Mensaje genérico para no revelar si el email existe
      throw new UnauthorizedException('Credenciales inválidas')
    }

    // Comparar la contraseña con el hash almacenado
    const passwordValido = await bcrypt.compare(dto.password, usuario.password)
    if (!passwordValido) {
      throw new UnauthorizedException('Credenciales inválidas')
    }

    // Generar tokens JWT
    const tokens = await this.generarTokens(
      usuario._id.toString(),
      usuario.email,
      usuario.rol,
    )

    return {
      ...tokens,
      user: {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        fechaRegistro: usuario.fechaRegistro,
      },
    }
  }

  /**
   * Renovar el access token usando el refresh token
   * El refresh token tiene mayor duración (7 días)
   */
  async refreshToken(refreshToken: string) {
    try {
      // Verificar el refresh token con el secret correspondiente
      const payload = this.jwtService.verify(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'ova_jwt_refresh_secret_super_seguro_2024',
      })

      // Verificar que el usuario aún existe
      const usuario = await this.usersService.findById(payload.sub)
      if (!usuario) {
        throw new UnauthorizedException('Usuario no encontrado')
      }

      // Generar nuevos tokens
      return this.generarTokens(
        usuario._id.toString(),
        usuario.email,
        usuario.rol,
      )
    } catch {
      throw new UnauthorizedException('Refresh token inválido o expirado')
    }
  }

  /**
   * Método privado para generar el par de tokens JWT
   * - accessToken: 15 minutos de duración
   * - refreshToken: 7 días de duración
   */
  private async generarTokens(userId: string, email: string, rol: string) {
    const payload = { sub: userId, email, rol }

    // Access token con duración corta (15 minutos)
    const accessToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'ova_jwt_secret_super_seguro_2024',
      expiresIn: '15m',
    })

    // Refresh token con duración larga (7 días)
    const refreshToken = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'ova_jwt_refresh_secret_super_seguro_2024',
      expiresIn: '7d',
    })

    return { accessToken, refreshToken }
  }
}
