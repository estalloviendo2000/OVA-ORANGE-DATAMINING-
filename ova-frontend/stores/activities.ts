// stores/activities.ts
// Store de actividades del OVA usando Pinia

import { defineStore } from 'pinia'
import type { Actividad } from '~/types'

interface ActivitiesState {
  activities: Actividad[]
  actividadActual: Actividad | null
  loading: boolean
  error: string | null
}

export const useActivitiesStore = defineStore('activities', {
  state: (): ActivitiesState => ({
    activities: [],
    actividadActual: null,
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Cargar todas las actividades del OVA
     */
    async fetchActivities() {
      if (this.activities.length > 0) return // Ya cargadas, no recargar
      this.loading = true
      try {
        const data = await $fetch<Actividad[]>('/api/activities')
        this.activities = data
      } catch (error: any) {
        this.error = error?.data?.statusMessage || 'Error al cargar actividades'
      } finally {
        this.loading = false
      }
    },

    /**
     * Cargar una actividad específica por competencia, elemento y etapa
     */
    async fetchActividad(competencia: number, elemento: number, etapa: string) {
      this.loading = true
      this.actividadActual = null
      try {
        const data = await $fetch<Actividad>(
          `/api/activities/${competencia}/${elemento}/${etapa}`
        )
        this.actividadActual = data
        return data
      } catch (error: any) {
        this.error = error?.data?.statusMessage || 'Actividad no encontrada'
        throw error
      } finally {
        this.loading = false
      }
    },
  },

  getters: {
    /**
     * Obtener actividad desde el caché local por competencia/elemento/etapa
     */
    getActividad: (state) => (
      competencia: number, elemento: number, etapa: string
    ): Actividad | undefined => {
      return state.activities.find(
        (a) =>
          a.competencia === competencia &&
          a.elemento === elemento &&
          a.etapa === etapa
      )
    },
  },
})
