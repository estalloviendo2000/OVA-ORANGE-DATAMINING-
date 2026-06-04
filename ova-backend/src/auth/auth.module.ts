// src/auth/auth.module.ts
// Módulo de autenticación
// Configura JWT, importa UsersModule y registra estrategias Passport

import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { PassportModule } from '@nestjs/passport'
import { AuthService } from './auth.service'
import { AuthController } from './auth.controller'
import { JwtStrategy } from './strategies/jwt.strategy'
import { UsersModule } from '../users/users.module'

@Module({
  imports: [
    // Importar UsersModule para tener acceso a UsersService
    UsersModule,

    // Configurar Passport con la estrategia JWT por defecto
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // Configurar el módulo JWT con el secret del access token
    // El refresh token usa un secret diferente configurado en AuthService
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'ova_jwt_secret_super_seguro_2024',
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [JwtModule, PassportModule],
})
export class AuthModule {}
