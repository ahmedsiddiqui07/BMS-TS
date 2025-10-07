import { pgTable, serial, integer } from "drizzle-orm/pg-core";
import { timestamps } from "../../constants/db";
import { users } from "./user";


export const chats = pgTable("chats", {
  id: serial("id").primaryKey(),
  to: integer("to")
    .notNull()
    .references(() => users.id),
  from: integer("from")
    .notNull()
    .references(() => users.id),
  ...timestamps,
});
