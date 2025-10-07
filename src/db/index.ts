import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { databaseConfig } from "../config/env";


export const pool = new Pool({
  user: databaseConfig.user,
  host: databaseConfig.host,
  database: databaseConfig.name,
  password: databaseConfig.password,
  port: databaseConfig.port,
  ssl: false,
});

// Initialize Drizzle ORM
export const db = drizzle(pool);
