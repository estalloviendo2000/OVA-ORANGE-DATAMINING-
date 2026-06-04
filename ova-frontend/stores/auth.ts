// stores/auth.ts
// Store de autenticación usando Pinia
// Gestiona el estado del usuario y las acciones de login/logout/register

import { defineStore } from 'pinia'
import type { User } from '~/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  }),

  actions: {
    /**
     * Iniciar sesión: llama al server de Nuxt que maneja las cookies
     */
    async login(email: string, password: string) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ user: User; ok: boolean }>('/api/auth/login', {
          method: 'POST',
          body: { email, password },
        })
        this.user = response.user
        this.isAuthenticated = true
        return response
      } catch (error: any) {
        this.error = error?.data?.statusMessage || 'Credenciales inválidas'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Registrar nuevo usuario
     */
    async register(nombre: string, email: string, password: string) {
      this.loading = true
      this.error = null
      try {
        const response = await $fetch<{ user: User; ok: boolean }>('/api/auth/register', {
          method: 'POST',
          body: { nombre, email, password },
        })
        this.user = response.user
        this.isAuthenticated = true
        return response
      } catch (error: any) {
        this.error = error?.data?.statusMessage || 'Error al registrar usuario'
        throw error
      } finally {
        this.loading = false
      }
    },

    /**
     * Obtener datos del usuario autenticado desde el servidor
     */
    async fetchMe() {
      try {
        const user = await $fetch<User>('/api/auth/me')
        this.user = user
        this.isAuthenticated = true
        return user
      } catch {
        this.user = null
        this.isAuthenticated = false
        return null
      }
    },

    /**
     * Renovar el access token usando el refresh token (en la cookie del servidor)
     */
    async refreshToken() {
      try {
        await $fetch('/api/auth/refresh', { method: 'POST' })
        return true
      } catch {
        this.logout()
        return false
      }
    },

    /**
     * Cerrar sesión: limpia el estado y las cookies desde el servidor
     */
    async logout() {
      try {
        await $fetch('/api/auth/logout', { method: 'POST' })
      } catch {}
      this.user = null
      this.isAuthenticated = false
    },
  },

  getters: {
    nombreUsuario: (state) => state.user?.nombre || 'Estudiante',
    inicialUsuario: (state) => (state.user?.nombre || 'E').charAt(0).toUpperCase(),
  },
})
