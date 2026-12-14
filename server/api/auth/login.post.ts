import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '../database'
import { users } from '../database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, password } = body

  const [user] = await db.select().from(users).where(eq(users.email, email))
  if (!user) {
    throw createError({ statusCode: 401, message: 'Неверный email или пароль' })
  }

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) {
    throw createError({ statusCode: 401, message: 'Неверный email или пароль' })
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    'SECRET_KEY',
    { expiresIn: '7d' }
  )

  return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } }
})