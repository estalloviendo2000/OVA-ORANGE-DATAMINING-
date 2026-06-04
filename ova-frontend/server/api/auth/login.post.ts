// server/api/auth/login.post.ts
// Endpoint del servidor Nuxt que recibe las credenciales del store
// y las reenvía al backend NestJS. Guarda los tokens en cookies HttpOnly.

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  try {
    // Llamar al backend NestJS
    const response = await $fetch<any>(`${config.apiBaseUrl}/api/auth/login`, {
      method: 'POST',
      body,
    })

    // Guardar access token en cookie HttpOnly (seguro, no accesible desde JS)
    setCookie(event, 'access_token', response.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 15, // 15 minutos
      path: '/',
    })

    // Guardar refresh token en cookie HttpOnly
    setCookie(event, 'refresh_token', response.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 días
      path: '/',
    })

    // Devolver solo los datos del usuario al cliente (no los tokens)
    return { user: response.user, ok: true }
  } catch (error: any) {
    const status = error?.response?.status || error?.statusCode || 500
    const message = error?.data?.message || error?.message || 'Error al iniciar sesión'
    throw createError({ statusCode: status, statusMessage: message })
  }
})
