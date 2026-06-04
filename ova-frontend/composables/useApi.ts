// composables/useApi.ts
// Composable para hacer llamadas a los endpoints del server de Nuxt
// Centraliza el manejo de errores y autenticación

export function useApi() {
  // Función helper para hacer llamadas a la Nuxt Server API
  async function apiFetch<T>(
    endpoint: string,
    options: Record<string, any> = {}
  ): Promise<T> {
    const data = await $fetch<T>(endpoint, {
      ...options,
      // Las cookies se envían automáticamente (credenciales incluidas)
    })
    return data
  }

  return { apiFetch }
}
