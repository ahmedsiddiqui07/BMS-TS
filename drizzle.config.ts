import { defineConfig } from "drizzle-kit";
import { config } from "./src/config/env";


export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema",
  out: "./drizzle",
  dbCredentials: {
    host: config.database.host,
    port: config.database.port,
    password: config.database.password,
    user: config.database.user,
    database: config.database.name,
    ssl:false
  },
  migrations: {
    table: "__drizzle_migrations__",
    schema: "public",
  },
  verbose: true,
  casing: "snake_case",
});
