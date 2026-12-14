// @ts-nocheck
import type { Config } from 'drizzle-kit'

export default {
  schema: './server/api/database/schema.ts',
  out: './server/database/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!
  }
} satisfies Config