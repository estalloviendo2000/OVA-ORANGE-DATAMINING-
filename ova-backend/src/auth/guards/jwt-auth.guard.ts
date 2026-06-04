// src/auth/guards/jwt-auth.guard.ts
// Guard que protege rutas usando la estrategia JWT de Passport
// Usar @UseGuards(JwtAuthGuard) en controladores protegidos

import { Injectable, ExecutionContext, UnauthorizedException } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  /**
   * Sobrescribimos canActivate para personalizar el mensaje de error
   */
  canActivate(context: ExecutionContext) {
    return super.canActivate(context)
  }

  /**
   * Manejo de errores de autenticación
   */
  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      throw err || new UnauthorizedException(
        'No autorizado - Se requiere token JWT válido'
      )
    }
    return user
  }
}
