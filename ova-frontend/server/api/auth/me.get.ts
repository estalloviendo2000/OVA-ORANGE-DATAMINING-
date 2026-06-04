// server/api/auth/me.get.ts
// Obtiene los datos del usuario autenticado desde NestJS
// Usa el access token guardado en la cookie HttpOnly

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const accessToken = getCookie(event, 'access_token')

  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: 'No autenticado' })
  }

  try {
    const response = await $fetch<any>(`${config.apiBaseUrl}/api/users/me`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    })
    return response
  } catch (error: any) {
    const status = error?.response?.status || 401
    throw createError({ statusCode: status, statusMessage: 'Sesión inválida' })
  }
})
