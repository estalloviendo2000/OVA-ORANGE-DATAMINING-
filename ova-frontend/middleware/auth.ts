// middleware/auth.ts
// Middleware de autenticación para Nuxt 3
// Protege todas las rutas excepto /login y /registro

export default defineNuxtRouteMiddleware((to, from) => {
  // Rutas públicas que no requieren autenticación
  const rutasPublicas = ['/login', '/registro']

  // Verificar si la ruta actual es pública
  if (rutasPublicas.includes(to.path)) {
    return // Permitir acceso sin autenticación
  }

  // Obtener el token de la cookie HttpOnly (se maneja via servidor en Nuxt)
  // En el lado del cliente, verificamos el estado del store
  const authStore = useAuthStore()

  // Si no está autenticado, redirigir al login
  if (!authStore.isAuthenticated) {
    return navigateTo('/login')
  }
})
