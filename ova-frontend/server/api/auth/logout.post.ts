// server/api/auth/logout.post.ts
// Cierra la sesión borrando las cookies HttpOnly

export default defineEventHandler(async (event) => {
  deleteCookie(event, 'access_token', { path: '/' })
  deleteCookie(event, 'refresh_token', { path: '/' })
  return { ok: true }
})
