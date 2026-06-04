// src/activities/schemas/activity.schema.ts
// Schema de Mongoose para las actividades del OVA
// Las actividades son predefinidas (seed data) y no cambian

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'

export type ActivityDocument = Activity & Document

// Sub-esquema para opciones de respuesta
class Opcion {
  @Prop({ required: true })
  id: string

  @Prop({ required: true })
  texto: string

  @Prop()
  esCorrecta?: boolean
}

// Sub-esquema para preguntas o items de la actividad
class PreguntaItem {
  @Prop({ required: true })
  id: string

  @Prop({ required: true })
  enunciado: string

  @Prop({ type: [Object], default: [] })
  opciones?: Opcion[]

  @Prop({ type: Object })
  respuestaCorrecta?: any // string o array de strings

  @Prop()
  explicacion?: string

  // Para actividades de arrastrar: categoría a la que pertenece el item
  @Prop()
  categoria?: string
}

// Sub-esquema para recursos educativos (videos, infografías, textos)
class Recurso {
  @Prop({ required: true, enum: ['video', 'imagen', 'texto', 'infografia'] })
  tipo: string

  @Prop({ required: true })
  titulo: string

  @Prop()
  url?: string

  @Prop()
  descripcion?: string
}

@Schema({ timestamps: true })
export class Activity {
  // Competencia a la que pertenece (1, 2 o 3)
  @Prop({ required: true, enum: [1, 2, 3] })
  competencia: number

  // Elemento dentro de la competencia (1, 2 o 3)
  @Prop({ required: true, enum: [1, 2, 3] })
  elemento: number

  // Etapa del proceso de aprendizaje
  @Prop({
    required: true,
    enum: ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion'],
  })
  etapa: string

  // Tipo de actividad interactiva
  @Prop({
    required: true,
    enum: ['quiz', 'arrastrar', 'seleccion', 'calculo', 'reflexion'],
  })
  tipo: string

  @Prop({ required: true })
  titulo: string

  @Prop({ required: true })
  descripcion: string

  @Prop({ required: true })
  instrucciones: string

  // Contenido: preguntas, items a arrastrar, etc.
  @Prop({ type: [Object], default: [] })
  contenido: PreguntaItem[]

  // Recursos educativos de apoyo
  @Prop({ type: [Object], default: [] })
  recursos: Recurso[]
}

export const ActivitySchema = SchemaFactory.createForClass(Activity)

// Índice único por competencia + elemento + etapa (solo una actividad por slot)
ActivitySchema.index(
  { competencia: 1, elemento: 1, etapa: 1 },
  { unique: true },
)
