import { pgTable, serial, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { timestamps } from "../../constants/db";



export const roles = pgTable("roles", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps,
});
