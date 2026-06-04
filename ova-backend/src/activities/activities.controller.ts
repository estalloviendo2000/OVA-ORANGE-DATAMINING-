// src/activities/activities.controller.ts
// Controlador de actividades del OVA
// Solo lectura (GET) - las actividades son predefinidas (no se crean desde el cliente)

import { Controller, Get, Param, UseGuards, ParseIntPipe } from '@nestjs/common'
import { ActivitiesService } from './activities.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('activities')
@UseGuards(JwtAuthGuard) // Proteger con autenticación JWT
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  /**
   * GET /api/activities
   * Obtener todas las actividades del OVA (45 actividades en total: 3 comp x 3 elem x 5 etapas)
   */
  @Get()
  async findAll() {
    return this.activitiesService.findAll()
  }

  /**
   * GET /api/activities/:competencia/:elemento/:etapa
   * Obtener la actividad específica para una etapa determinada
   * Ejemplo: GET /api/activities/1/2/aplicacion
   */
  @Get(':competencia/:elemento/:etapa')
  async findOne(
    @Param('competencia', ParseIntPipe) competencia: number,
    @Param('elemento', ParseIntPipe) elemento: number,
    @Param('etapa') etapa: string,
  ) {
    return this.activitiesService.findOne(competencia, elemento, etapa)
  }
}
