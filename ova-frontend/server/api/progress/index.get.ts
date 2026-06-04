// server/api/progress/index.get.ts
// Obtiene todo el progreso del usuario autenticado desde NestJS

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  try {
    return await $fetch(`${config.apiBaseUrl}/api/progress/me`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  } catch (error: any) {
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.data?.message || 'Error al obtener progreso',
    })
  }
})
