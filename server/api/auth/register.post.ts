import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from '../database'
import { users } from '../database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { email, name, password } = body

  if (!email || !name || !password) {
    throw createError({ statusCode: 400, message: 'Заполните все поля' })
  }

  const existing = await db.select().from(users).where(eq(users.email, email))
  if (existing.length > 0) {
    throw createError({ statusCode: 409, message: 'Пользователь уже существует' })
  }

  const passwordHash = await bcrypt.hash(password, 10)

  const [newUser] = await db.insert(users).values({
    email,
    name,
    passwordHash,
    role: 'client'
  }).returning()

  if (!newUser) {
    throw createError({ statusCode: 500, message: 'Ошибка создания пользователя' })
  }

  const token = jwt.sign(
    { userId: newUser.id, role: newUser.role },
    'SECRET_KEY',
    { expiresIn: '7d' }
  )

  return { 
    token, 
    user: { 
      id: newUser.id, 
      email: newUser.email, 
      name: newUser.name, 
      role: newUser.role 
    } 
  }
})