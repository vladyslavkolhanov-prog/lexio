import { neon } from "@neondatabase/serverless"
import { drizzle as drizzleNeonDriver } from "drizzle-orm/neon-http"
import { drizzle as drizzlePgDriver } from "drizzle-orm/node-postgres"
import { Pool } from "pg"

import { ENV_SERVER } from "@/shared/env.server"

import * as authSchema from "./schemas/auth"
import * as wordsSchema from "./schemas/words"

const schema = { ...authSchema, ...wordsSchema }

const connectionString = ENV_SERVER.DATABASE_URL

const dbClient =
  ENV_SERVER.DB_DRIVER === "neon"
    ? drizzleNeonDriver(neon(connectionString), { schema })
    : drizzlePgDriver(new Pool({ connectionString }), { schema })

export { dbClient }
