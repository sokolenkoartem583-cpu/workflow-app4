import { pgTable, serial, text, timestamp, integer, boolean } from 'drizzle-orm/pg-core'

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: text('role').notNull().default('client'),
  passwordHash: text('password_hash').notNull(),
  isActive: boolean('is_active').notNull().default(true), // <-- добавили сюда
  createdAt: timestamp('created_at').defaultNow().notNull()
})

export const requests = pgTable('requests', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  status: text('status').notNull().default('open'),
  priority: text('priority').notNull().default('medium'),
  authorId: integer('author_id').references(() => users.id),
  assigneeId: integer('assignee_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow().notNull()
})