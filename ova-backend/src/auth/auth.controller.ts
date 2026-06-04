// src/auth/auth.controller.ts
// Controlador de autenticación
// Expone endpoints públicos de registro, login y refresh

import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common'
import { AuthService } from './auth.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import { RefreshTokenDto } from './dto/refresh-token.dto'
import { JwtAuthGuard } from './guards/jwt-auth.guard'

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /api/auth/register
   * Registrar un nuevo estudiante
   * Devuelve: { accessToken, refreshToken, user }
   */
  @Post('register')
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto)
  }

  /**
   * POST /api/auth/login
   * Iniciar sesión con email y contraseña
   * Devuelve: { accessToken, refreshToken, user }
   */
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto)
  }

  /**
   * POST /api/auth/refresh
   * Renovar el access token usando el refresh token
   * Devuelve: { accessToken, refreshToken }
   */
  @Post('refresh')
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.refreshToken)
  }

  /**
   * GET /api/auth/me
   * Obtener datos del usuario autenticado
   * Requiere token JWT válido en el header Authorization
   */
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMe(@Request() req: any) {
    // req.user viene del JwtStrategy.validate()
    return { user: req.user }
  }
}
