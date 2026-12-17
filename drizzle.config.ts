import dotenv from "dotenv"
import { defineConfig } from "drizzle-kit"

const nodeEnv = process.env.NODE_ENV
dotenv.config({ path: `./.env.${nodeEnv}.local` })
const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not defined")
}

export default defineConfig({
  out: "./src/infrastructure/db/migrations",
  schema: "./src/infrastructure/db/schemas",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl,
  },
  casing: "snake_case",
})
