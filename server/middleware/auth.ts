import jwt from 'jsonwebtoken'

export default defineEventHandler((event) => {
  const url = event.node.req.url || ''
  if (!url.startsWith('/api/')) return
  if (url.startsWith('/api/auth/')) return

  const authHeader = getHeader(event, 'authorization')
  if (!authHeader) {
    throw createError({ statusCode: 401, message: 'Требуется авторизация' })
  }

  const token = authHeader.replace('Bearer ', '')

  try {
    const decoded = jwt.verify(token, 'SECRET_KEY') as { userId: number, role: string }
    event.context.user = decoded

    // Проверка ролей для админских путей
    if (url.startsWith('/api/users') && decoded.role !== 'admin') {
      throw createError({ statusCode: 403, message: 'Доступ запрещен. Требуются права администратора' })
    }
  } catch (e) {
    if (e && (e as any).statusCode) throw e
    throw createError({ statusCode: 401, message: 'Неверный токен' })
  }
})