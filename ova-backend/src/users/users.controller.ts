// src/users/users.controller.ts
// Controlador de usuarios
// Rutas protegidas por el guard JWT de autenticación

import { Controller, Get, UseGuards, Request } from '@nestjs/common'
import { UsersService } from './users.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * GET /api/users/me
   * Devuelve el perfil del usuario autenticado
   * Requiere token JWT válido en el header Authorization
   */
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMiPerfil(@Request() req: any) {
    // req.user viene del JwtStrategy después de validar el token
    return this.usersService.getMiPerfil(req.user.userId)
  }
}
