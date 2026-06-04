// src/activities/activities.service.ts
// Servicio de actividades - consulta las actividades predefinidas en MongoDB

import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { Activity, ActivityDocument } from './schemas/activity.schema'

@Injectable()
export class ActivitiesService {
  constructor(
    @InjectModel(Activity.name)
    private activityModel: Model<ActivityDocument>,
  ) {}

  /**
   * Obtener todas las actividades del OVA
   * Ordenadas por competencia > elemento > etapa
   */
  async findAll(): Promise<ActivityDocument[]> {
    return this.activityModel
      .find()
      .sort({ competencia: 1, elemento: 1, etapa: 1 })
      .exec()
  }

  /**
   * Obtener una actividad específica por su ubicación en el OVA
   * competencia: 1|2|3, elemento: 1|2|3, etapa: nombre de la etapa
   */
  async findOne(
    competencia: number,
    elemento: number,
    etapa: string,
  ): Promise<ActivityDocument> {
    const actividad = await this.activityModel
      .findOne({ competencia, elemento, etapa })
      .exec()

    if (!actividad) {
      throw new NotFoundException(
        `Actividad no encontrada: Competencia ${competencia}, Elemento ${elemento}, Etapa ${etapa}`,
      )
    }

    return actividad
  }
}
