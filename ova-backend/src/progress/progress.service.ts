// src/progress/progress.service.ts
// Servicio de progreso del estudiante
// Maneja guardado upsert, lectura y cálculo de resumen por competencia

import { Injectable } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model, Types } from 'mongoose'
import { Progress, ProgressDocument } from './schemas/progress.schema'
import { GuardarProgresoDto } from './dto/guardar-progreso.dto'

// Total de etapas por elemento (siempre 5)
const TOTAL_ETAPAS_POR_ELEMENTO = 5
// Total de elementos por competencia (siempre 3)
const TOTAL_ELEMENTOS_POR_COMPETENCIA = 3
// Total de etapas por competencia
const TOTAL_ETAPAS_POR_COMPETENCIA =
  TOTAL_ETAPAS_POR_ELEMENTO * TOTAL_ELEMENTOS_POR_COMPETENCIA // = 15

@Injectable()
export class ProgressService {
  constructor(
    @InjectModel(Progress.name)
    private progressModel: Model<ProgressDocument>,
  ) {}

  /**
   * Guardar o actualizar el progreso de una etapa específica
   * Usa findOneAndUpdate con upsert para crear si no existe o actualizar si ya existe
   */
  async guardarProgreso(userId: string, dto: GuardarProgresoDto) {
    const filtro = {
      userId: new Types.ObjectId(userId),
      competencia: dto.competencia,
      elemento: dto.elemento,
      etapa: dto.etapa,
    }

    const actualizacion = {
      $set: {
        completado: dto.completado,
        puntaje: dto.puntaje,
        respuestas: dto.respuestas || [],
        fechaCompletado: dto.completado ? new Date() : undefined,
      },
    }

    const opciones = {
      upsert: true,       // Crear si no existe
      new: true,          // Retornar el documento actualizado
      setDefaultsOnInsert: true,
    }

    return this.progressModel.findOneAndUpdate(filtro, actualizacion, opciones)
  }

  /**
   * Obtener todo el progreso del usuario autenticado
   */
  async getMiProgreso(userId: string): Promise<ProgressDocument[]> {
    return this.progressModel
      .find({ userId: new Types.ObjectId(userId) })
      .sort({ competencia: 1, elemento: 1, etapa: 1 })
      .exec()
  }

  /**
   * Calcular el resumen de progreso por competencia
   * Retorna el porcentaje de avance para cada competencia y el global
   */
  async getMiResumen(userId: string) {
    // Obtener todas las etapas completadas del usuario
    const etapasCompletadas = await this.progressModel
      .find({
        userId: new Types.ObjectId(userId),
        completado: true,
      })
      .exec()

    // Calcular porcentaje por competencia
    const resumenCompetencias = [1, 2, 3].map((numCompetencia) => {
      // Contar cuántas etapas de esta competencia están completadas
      const etapasDeLaCompetencia = etapasCompletadas.filter(
        (e) => e.competencia === numCompetencia,
      )

      const porcentaje = Math.round(
        (etapasDeLaCompetencia.length / TOTAL_ETAPAS_POR_COMPETENCIA) * 100,
      )

      // Calcular cuántos elementos completos tiene (todas sus 5 etapas completadas)
      const elementosCompletados = [1, 2, 3].filter((numElemento) => {
        const etapasDeElemento = etapasDeLaCompetencia.filter(
          (e) => e.elemento === numElemento,
        )
        return etapasDeElemento.length === TOTAL_ETAPAS_POR_ELEMENTO
      }).length

      return {
        competencia: numCompetencia,
        porcentaje,
        elementosCompletados,
        totalElementos: TOTAL_ELEMENTOS_POR_COMPETENCIA,
      }
    })

    // Calcular el progreso global (promedio de las 3 competencias)
    const progresoGlobal = Math.round(
      resumenCompetencias.reduce((acc, c) => acc + c.porcentaje, 0) / 3,
    )

    return {
      competencias: resumenCompetencias,
      progresoGlobal,
    }
  }
}
