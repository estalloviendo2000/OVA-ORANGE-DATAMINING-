// server/api/auth/register.post.ts
// Endpoint del servidor Nuxt para registro de nuevos usuarios

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const config = useRuntimeConfig()

  try {
    const response = await $fetch<any>(`${config.apiBaseUrl}/api/auth/register`, {
      method: 'POST',
      body,
    })

    // Guardar tokens en cookies HttpOnly igual que en login
    setCookie(event, 'access_token', response.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 15,
      path: '/',
    })

    setCookie(event, 'refresh_token', response.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return { user: response.user, ok: true }
  } catch (error: any) {
    const status = error?.response?.status || error?.statusCode || 500
    const message = error?.data?.message || error?.message || 'Error al registrar usuario'
    throw createError({ statusCode: status, statusMessage: message })
  }
})
