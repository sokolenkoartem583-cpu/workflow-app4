import { db } from './database'
import { requests } from './database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const user = event.context.user
  if (!user) throw createError({ statusCode: 401, message: 'Требуется авторизация' })

  // Клиент видит только свои заявки
  if (user.role === 'client') {
    return await db.select().from(requests).where(eq(requests.authorId, user.userId))
  }

  // Админ и оператор видят все
  return await db.select().from(requests)
})