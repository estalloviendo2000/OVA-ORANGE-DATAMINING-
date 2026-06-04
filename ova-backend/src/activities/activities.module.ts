// src/activities/activities.module.ts
// Módulo de actividades del OVA
// Las actividades son predefinidas y se cargan con el script seed

import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'
import { ActivitiesService } from './activities.service'
import { ActivitiesController } from './activities.controller'
import { Activity, ActivitySchema } from './schemas/activity.schema'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [
    // Registrar el schema de Activity en Mongoose
    MongooseModule.forFeature([{ name: Activity.name, schema: ActivitySchema }]),
    // Para poder usar JwtAuthGuard en el controlador
    AuthModule,
  ],
  controllers: [ActivitiesController],
  providers: [ActivitiesService],
  exports: [ActivitiesService],
})
export class ActivitiesModule {}
