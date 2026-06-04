// src/progress/dto/guardar-progreso.dto.ts
// DTO para guardar o actualizar el progreso de una etapa

import {
  IsNumber,
  IsString,
  IsBoolean,
  IsArray,
  IsOptional,
  Min,
  Max,
  IsIn,
} from 'class-validator'

export class GuardarProgresoDto {
  @IsNumber()
  @IsIn([1, 2, 3], { message: 'La competencia debe ser 1, 2 o 3' })
  competencia: number

  @IsNumber()
  @IsIn([1, 2, 3], { message: 'El elemento debe ser 1, 2 o 3' })
  elemento: number

  @IsString()
  @IsIn(
    ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion'],
    { message: 'Etapa inválida' },
  )
  etapa: string

  @IsBoolean()
  completado: boolean

  @IsNumber()
  @Min(0)
  @Max(100)
  puntaje: number

  @IsArray()
  @IsOptional()
  respuestas?: Array<{ preguntaId: string; respuestaUsuario: any }>
}
