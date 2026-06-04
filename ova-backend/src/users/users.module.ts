// src/users/users.module.ts
// Módulo de usuarios - exporta UsersService para uso en AuthModule

import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { UsersService } from './users.service'
import { UsersController } from './users.controller'
import { User, UserSchema } from './schemas/user.schema'

@Module({
  imports: [
    // Registrar el schema de Usuario en Mongoose
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [UsersService],
  // Exportar UsersService para que AuthModule pueda usarlo
  exports: [UsersService],
})
export class UsersModule {}
