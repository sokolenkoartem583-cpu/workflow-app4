import { db } from './database'
import { requests } from './database/schema'
import { z } from 'zod'

const createRequestSchema = z.object({
  title: z.string().min(3, 'Название должно быть не менее 3 символов'),
  priority: z.enum(['low', 'medium', 'high']).default('medium')
})

export default defineEventHandler(async (event) => {
  const user = event.context.user
  if (!user) throw createError({ statusCode: 401, message: 'Требуется авторизация' })

  const body = await readBody(event)
  const parsed = createRequestSchema.safeParse(body)
  
  if (!parsed.success) {
    throw createError({ 
      statusCode: 400, 
      message: parsed.error.issues[0]?.message || 'Ошибка валидации' 
    })
  }

  const [newRequest] = await db.insert(requests).values({
    title: parsed.data.title,
    priority: parsed.data.priority,
    status: 'open',
    authorId: user.userId
  }).returning()

  return newRequest
})