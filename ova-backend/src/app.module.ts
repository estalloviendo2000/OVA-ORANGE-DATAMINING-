// src/app.module.ts
// Módulo raíz de la aplicación NestJS
// Configura la conexión a MongoDB y registra todos los módulos

import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'
import { ProgressModule } from './progress/progress.module'
import { ActivitiesModule } from './activities/activities.module'

@Module({
  imports: [
    // Cargar variables de entorno desde .env globalmente
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Conexión a MongoDB usando la URI del archivo .env
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/ova-orange-db', {
      dbName: 'ova-orange-db',
    }),

    // Módulos de la aplicación
    AuthModule,
    UsersModule,
    ProgressModule,
    ActivitiesModule,
  ],
})
export class AppModule {}
