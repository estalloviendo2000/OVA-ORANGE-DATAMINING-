// server/api/activities/index.get.ts
// Obtiene todas las actividades del OVA desde NestJS

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  try {
    return await $fetch(`${config.apiBaseUrl}/api/activities`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
  } catch (error: any) {
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.data?.message || 'Error al obtener actividades',
    })
  }
})
