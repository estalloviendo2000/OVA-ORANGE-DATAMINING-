// src/main.ts
// Punto de entrada del servidor NestJS
// Configura CORS, validación global y puerto

import { NestFactory } from '@nestjs/core'
import { ValidationPipe } from '@nestjs/common'
import { AppModule } from './app.module'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Habilitar CORS para permitir peticiones desde el frontend Nuxt
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true, // Necesario para cookies HttpOnly
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })

  // Validación global con class-validator
  // whitelist: elimina propiedades no declaradas en DTOs
  // forbidNonWhitelisted: lanza error si se envían propiedades extra
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true, // Transforma tipos automáticamente
    }),
  )

  // Prefijo global de la API
  app.setGlobalPrefix('api')

  const port = process.env.PORT || 3001
  await app.listen(port)
  console.log(`🚀 Servidor OVA corriendo en: http://localhost:${port}/api`)
}

bootstrap()
