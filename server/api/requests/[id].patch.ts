import { db } from '../database'
import { requests, users } from '../database/schema'
import { eq } from 'drizzle-orm'
import { z } from 'zod'

const updateSchema = z.object({
  status: z.enum(['open', 'in_progress', 'closed']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  assigneeId: z.number().optional()
})

export default defineEventHandler(async (event) => {
  const user = event.context.user
  const id = Number(event.context.params?.id)
  
  const body = await readBody(event)
  const parsed = updateSchema.safeParse(body)
  
  if (!parsed.success) {
    throw createError({ statusCode: 400, message: parsed.error.issues[0]?.message || 'Ошибка валидации' })
  }

  const [existing] = await db.select().from(requests).where(eq(requests.id, id))
  if (!existing) throw createError({ statusCode: 404, message: 'Заявка не найдена' })

  if (parsed.data.assigneeId) {
    const [assignee] = await db.select().from(users).where(eq(users.id, parsed.data.assigneeId))
    if (!assignee || !assignee.isActive) {
      throw createError({ statusCode: 400, message: 'Нельзя назначить деактивированного пользователя' })
    }
  }

  if (user.role === 'client' && existing.authorId !== user.userId) {
    throw createError({ statusCode: 403, message: 'Нет прав на изменение этой заявки' })
  }

  if (user.role === 'client' && (parsed.data.status || parsed.data.assigneeId)) {
    throw createError({ statusCode: 403, message: 'Клиент не может менять статус или исполнителя' })
  }
  // Правила переходов статусов
if (parsed.data.status && existing.status === 'closed' && parsed.data.status !== 'closed') {
  if (user.role !== 'admin') {
    throw createError({ statusCode: 403, message: 'Только администратор может открыть закрытую заявку' })
  }
}

  const [updated] = await db.update(requests)
    .set(parsed.data)
    .where(eq(requests.id, id))
    .returning()

  return updated
})