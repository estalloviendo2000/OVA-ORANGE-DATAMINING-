// types/index.ts
// Tipos TypeScript compartidos en todo el proyecto frontend

// =============================================
// TIPOS DE AUTENTICACIÓN
// =============================================

export interface User {
  _id: string
  nombre: string
  email: string
  rol: 'estudiante'
  fechaRegistro: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  nombre: string
  email: string
  password: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: User
}

// =============================================
// TIPOS DE PROGRESO
// =============================================

export type Competencia = 1 | 2 | 3
export type Elemento = 1 | 2 | 3
export type Etapa = 'exploracion' | 'conceptualizacion' | 'aplicacion' | 'sintesis' | 'evaluacion'

export interface Respuesta {
  preguntaId: string
  respuestaUsuario: string | string[]
}

export interface ProgresoItem {
  _id?: string
  userId: string
  competencia: Competencia
  elemento: Elemento
  etapa: Etapa
  completado: boolean
  puntaje: number
  respuestas: Respuesta[]
  fechaCompletado?: string
}

export interface ResumenCompetencia {
  competencia: Competencia
  porcentaje: number
  elementosCompletados: number
  totalElementos: number
}

export interface ResumenProgreso {
  competencias: ResumenCompetencia[]
  progresoGlobal: number
}

// =============================================
// TIPOS DE ACTIVIDADES
// =============================================

export type TipoActividad = 'quiz' | 'arrastrar' | 'seleccion' | 'calculo' | 'reflexion'

export interface Opcion {
  id: string
  texto: string
  esCorrecta?: boolean
}

export interface Pregunta {
  id: string
  enunciado: string
  opciones?: Opcion[]
  respuestaCorrecta?: string | string[]
  explicacion?: string
}

export interface Item {
  id: string
  texto: string
  categoria: string
}

export interface Recurso {
  tipo: 'video' | 'imagen' | 'texto' | 'infografia'
  titulo: string
  url?: string
  descripcion?: string
}

export interface Actividad {
  _id?: string
  competencia: Competencia
  elemento: Elemento
  etapa: Etapa
  tipo: TipoActividad
  titulo: string
  descripcion: string
  instrucciones: string
  contenido: Pregunta[] | Item[] | any[]
  recursos: Recurso[]
}

// =============================================
// TIPOS DE NAVEGACIÓN
// =============================================

export interface EtapaNav {
  nombre: Etapa
  label: string
  icono: string
  completada: boolean
  activa: boolean
}

export interface ElementoNav {
  numero: Elemento
  titulo: string
  bloqueado: boolean
  completado: boolean
  etapas: EtapaNav[]
}

export interface CompetenciaNav {
  numero: Competencia
  titulo: string
  descripcion: string
  icono: string
  bloqueada: boolean
  completada: boolean
  elementos: ElementoNav[]
  porcentaje: number
}
