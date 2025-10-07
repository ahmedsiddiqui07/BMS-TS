import {
  pgTable,
  serial,
  varchar,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { roles } from "./role";
import { timestamps } from "../../constants/db";



export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 50 }).notNull(),
  email: varchar("email", { length: 50 }).notNull().unique(),
  password: varchar("password", { length: 100 }),
  roleId: integer("role_id")
    .notNull()
    .references(() => roles.id, { onDelete: "cascade" }),
  isActive: boolean("is_active").default(true).notNull(),
  providerId: varchar("provider_id", { length: 255 }),
  oauthProvider: varchar("oauth_provider", { length: 255 }),
  ...timestamps,
});
