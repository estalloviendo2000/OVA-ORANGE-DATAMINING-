// server/api/auth/refresh.post.ts
// Renueva el access token usando el refresh token de la cookie HttpOnly

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()

  // Leer el refresh token desde la cookie HttpOnly (nunca desde el cliente)
  const refreshToken = getCookie(event, 'refresh_token')

  if (!refreshToken) {
    throw createError({ statusCode: 401, statusMessage: 'No hay refresh token' })
  }

  try {
    const response = await $fetch<any>(`${config.apiBaseUrl}/api/auth/refresh`, {
      method: 'POST',
      body: { refreshToken },
    })

    // Renovar la cookie del access token
    setCookie(event, 'access_token', response.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 15,
      path: '/',
    })

    // Renovar también el refresh token (rotación de tokens)
    setCookie(event, 'refresh_token', response.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return { ok: true }
  } catch (error: any) {
    // Limpiar cookies si el refresh falla
    deleteCookie(event, 'access_token')
    deleteCookie(event, 'refresh_token')
    throw createError({ statusCode: 401, statusMessage: 'Sesión expirada, inicia sesión nuevamente' })
  }
})
