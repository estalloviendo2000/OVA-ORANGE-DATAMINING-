// src/progress/schemas/progress.schema.ts
// Schema de Mongoose para el registro del progreso de cada estudiante
// Cada documento representa una etapa completada por un usuario

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document, Types } from 'mongoose'

export type ProgressDocument = Progress & Document

// Sub-esquema para las respuestas del estudiante
class Respuesta {
  @Prop({ required: true })
  preguntaId: string

  @Prop({ type: Object, required: true })
  respuestaUsuario: any // Puede ser string o array según el tipo de actividad
}

@Schema({ timestamps: true })
export class Progress {
  // Referencia al usuario propietario del progreso
  @Prop({ type: Types.ObjectId, ref: 'User', required: true, index: true })
  userId: Types.ObjectId

  // Competencia (1, 2 o 3)
  @Prop({ required: true, enum: [1, 2, 3] })
  competencia: number

  // Elemento dentro de la competencia (1, 2 o 3)
  @Prop({ required: true, enum: [1, 2, 3] })
  elemento: number

  // Etapa dentro del elemento
  @Prop({
    required: true,
    enum: ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion'],
  })
  etapa: string

  // Si la etapa fue completada exitosamente
  @Prop({ default: false })
  completado: boolean

  // Puntaje obtenido (0-100)
  @Prop({ default: 0, min: 0, max: 100 })
  puntaje: number

  // Respuestas del estudiante a las preguntas de la actividad
  @Prop({ type: [Object], default: [] })
  respuestas: Respuesta[]

  // Fecha en que se completó la etapa
  @Prop()
  fechaCompletado: Date
}

export const ProgressSchema = SchemaFactory.createForClass(Progress)

// Índice compuesto único: un usuario solo puede tener UN registro por etapa
ProgressSchema.index(
  { userId: 1, competencia: 1, elemento: 1, etapa: 1 },
  { unique: true },
)
