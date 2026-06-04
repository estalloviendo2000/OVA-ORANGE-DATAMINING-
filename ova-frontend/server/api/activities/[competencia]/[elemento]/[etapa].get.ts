// server/api/activities/[competencia]/[elemento]/[etapa].get.ts
// Obtiene una actividad específica por competencia, elemento y etapa

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  // Extraer parámetros de la ruta dinámica
  const { competencia, elemento, etapa } = event.context.params as {
    competencia: string
    elemento: string
    etapa: string
  }

  try {
    return await $fetch(
      `${config.apiBaseUrl}/api/activities/${competencia}/${elemento}/${etapa}`,
      { headers: { Authorization: `Bearer ${accessToken}` } }
    )
  } catch (error: any) {
    throw createError({
      statusCode: error?.response?.status || 404,
      statusMessage: error?.data?.message || 'Actividad no encontrada',
    })
  }
})
