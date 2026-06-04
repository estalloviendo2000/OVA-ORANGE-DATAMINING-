// src/progress/progress.controller.ts
// Controlador de progreso - todos los endpoints están protegidos con JWT

import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common'
import { ProgressService } from './progress.service'
import { GuardarProgresoDto } from './dto/guardar-progreso.dto'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('progress')
@UseGuards(JwtAuthGuard) // Aplicar guard a todo el controlador
export class ProgressController {
  constructor(private readonly progressService: ProgressService) {}

  /**
   * POST /api/progress
   * Guardar o actualizar el progreso de una etapa
   * Body: { competencia, elemento, etapa, completado, puntaje, respuestas }
   */
  @Post()
  async guardarProgreso(
    @Request() req: any,
    @Body() dto: GuardarProgresoDto,
  ) {
    return this.progressService.guardarProgreso(req.user.userId, dto)
  }

  /**
   * GET /api/progress/me
   * Obtener todo el progreso del usuario autenticado
   * Retorna array de documentos de progreso
   */
  @Get('me')
  async getMiProgreso(@Request() req: any) {
    return this.progressService.getMiProgreso(req.user.userId)
  }

  /**
   * GET /api/progress/me/resumen
   * Obtener el resumen de progreso por competencia
   * Retorna: { competencias: [...], progresoGlobal: number }
   */
  @Get('me/resumen')
  async getMiResumen(@Request() req: any) {
    return this.progressService.getMiResumen(req.user.userId)
  }
}
