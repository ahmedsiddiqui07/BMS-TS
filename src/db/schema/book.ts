import {
  pgTable,
  serial,
  varchar,
  integer,
  boolean,
} from "drizzle-orm/pg-core";
import { timestamps } from "../../constants/db";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 100 }).notNull(),
  author: varchar("author", { length: 100 }).notNull(),
  stock: integer("stock").default(0),
  isAvailable: boolean("is_available").default(true),
  isActive: boolean("is_active").default(true).notNull(),
  ...timestamps,
});
