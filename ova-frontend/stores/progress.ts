// stores/progress.ts
// Store de progreso del estudiante usando Pinia

import { defineStore } from 'pinia'
import type { ProgresoItem, ResumenProgreso } from '~/types'

interface ProgressState {
  progreso: ProgresoItem[]
  resumen: ResumenProgreso | null
  loading: boolean
  error: string | null
}

export const useProgressStore = defineStore('progress', {
  state: (): ProgressState => ({
    progreso: [],
    resumen: null,
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Cargar todo el progreso del usuario desde el server de Nuxt
     */
    async fetchProgreso() {
      this.loading = true
      try {
        const data = await $fetch<ProgresoItem[]>('/api/progress')
        this.progreso = data
      } catch (error: any) {
        this.error = error?.data?.statusMessage || 'Error al cargar progreso'
      } finally {
        this.loading = false
      }
    },

    /**
     * Cargar el resumen de progreso por competencia
     */
    async fetchResumen() {
      try {
        const data = await $fetch<ResumenProgreso>('/api/progress/resumen')
        this.resumen = data
      } catch {
        // Si falla, usar valores por defecto
        this.resumen = {
          competencias: [
            { competencia: 1, porcentaje: 0, elementosCompletados: 0, totalElementos: 3 },
            { competencia: 2, porcentaje: 0, elementosCompletados: 0, totalElementos: 3 },
            { competencia: 3, porcentaje: 0, elementosCompletados: 0, totalElementos: 3 },
          ],
          progresoGlobal: 0,
        }
      }
    },

    /**
     * Guardar o actualizar el progreso de una etapa
     */
    async guardarProgreso(data: {
      competencia: number
      elemento: number
      etapa: string
      completado: boolean
      puntaje: number
      respuestas?: any[]
    }) {

      try {
        const resultado = await $fetch<ProgresoItem>('/api/progress/guardar', {
          method: 'POST',
          body: data,
        })

        // Actualizar el estado local: reemplazar si existe, agregar si es nuevo
        const idx = this.progreso.findIndex(
          (p) =>
            p.competencia === data.competencia &&
            p.elemento === data.elemento &&
            p.etapa === data.etapa
        )

        if (idx >= 0) {
          this.progreso[idx] = resultado
        } else {
          this.progreso.push(resultado)
        }

        // Recargar el resumen para que el progreso global se actualice
        await this.fetchResumen()
        return resultado
      } catch (error: any) {
        throw new Error(error?.data?.statusMessage || 'Error al guardar progreso')
      }
    },
  },

  getters: {
    /**
     * Porcentaje de progreso global (promedio de las 3 competencias)
     */
    progresoGlobal: (state): number => state.resumen?.progresoGlobal ?? 0,

    /**
     * Obtener progreso de una etapa específica
     */
    getEtapas: (state) => (competencia: number, elemento: number) => {
      return state.progreso.filter(
        (p) => p.competencia === competencia && p.elemento === elemento
      )
    },

    /**
     * Verificar si una etapa específica está completada
     */
    etapaCompletada: (state) => (
      competencia: number, elemento: number, etapa: string
    ): boolean => {
      return state.progreso.some(
        (p) =>
          p.competencia === competencia &&
          p.elemento === elemento &&
          p.etapa === etapa &&
          p.completado
      )
    },

    /**
     * Verificar si un elemento está completado (todas sus 5 etapas)
     */
    elementoCompletado: (state) => (competencia: number, elemento: number): boolean => {
      const etapas = ['exploracion', 'conceptualizacion', 'aplicacion', 'sintesis', 'evaluacion']
      return etapas.every((etapa) =>
        state.progreso.some(
          (p) =>
            p.competencia === competencia &&
            p.elemento === elemento &&
            p.etapa === etapa &&
            p.completado
        )
      )
    },

    /**
     * Porcentaje de avance de una competencia específica
     */
    porcentajeCompetencia: (state) => (competencia: number): number => {
      return state.resumen?.competencias.find((c) => c.competencia === competencia)?.porcentaje ?? 0
    },
  },
})
