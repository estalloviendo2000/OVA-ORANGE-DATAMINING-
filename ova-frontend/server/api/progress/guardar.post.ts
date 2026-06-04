// server/api/progress/guardar.post.ts
// Guarda o actualiza el progreso de una etapa específica

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  const body = await readBody(event)

  try {
    return await $fetch(`${config.apiBaseUrl}/api/progress`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body,
    })
  } catch (error: any) {
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.data?.message || 'Error al guardar progreso',
    })
  }
})
