import { db } from '../database'
import { users } from '../database/schema'

export default defineEventHandler(async (event) => {
  const allUsers = await db.select({
    id: users.id,
    email: users.email,
    name: users.name,
    role: users.role
  }).from(users)
  
  return allUsers
})