// src/auth/strategies/jwt.strategy.ts
// Estrategia Passport para validar JWT en el header Authorization
// Extrae el token del header "Bearer <token>" y valida su firma

import { Injectable, UnauthorizedException } from '@nestjs/common'
import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { UsersService } from '../../users/users.service'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private usersService: UsersService) {
    super({
      // Extraer el token del header "Authorization: Bearer <token>"
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // No ignorar tokens expirados
      ignoreExpiration: false,
      // Secret para verificar la firma
      secretOrKey: process.env.JWT_SECRET || 'ova_jwt_secret_super_seguro_2024',
    })
  }

  /**
   * Se ejecuta después de que Passport verifica la firma del token
   * El payload es el objeto que se firmó al crear el token
   * El valor retornado se asigna a req.user
   */
  async validate(payload: { sub: string; email: string; rol: string }) {
    const usuario = await this.usersService.findById(payload.sub)

    if (!usuario) {
      throw new UnauthorizedException('Token inválido - usuario no encontrado')
    }

    // req.user tendrá estos campos disponibles en los controladores
    return {
      userId: payload.sub,
      email: payload.email,
      rol: payload.rol,
    }
  }
}
