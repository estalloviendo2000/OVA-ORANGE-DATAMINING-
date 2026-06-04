// src/progress/progress.module.ts
// Módulo de progreso estudiantil

import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ProgressService } from './progress.service'
import { ProgressController } from './progress.controller'
import { Progress, ProgressSchema } from './schemas/progress.schema'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Progress.name, schema: ProgressSchema }]),
    AuthModule, // Para usar JwtAuthGuard
  ],
  controllers: [ProgressController],
  providers: [ProgressService],
  exports: [ProgressService],
})
export class ProgressModule {}
