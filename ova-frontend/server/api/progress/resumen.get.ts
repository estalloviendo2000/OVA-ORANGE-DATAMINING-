// server/api/progress/resumen.get.ts
// Obtiene el resumen de progreso por competencia

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  try {
    return await $fetch(`${config.apiBaseUrl}/api/progress/me/resumen`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  } catch (error: any) {
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.data?.message || 'Error al obtener resumen',
    })
  }
})
