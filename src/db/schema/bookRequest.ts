import { pgTable, serial, integer, varchar, pgEnum } from "drizzle-orm/pg-core";
import { users } from "./user";
import { books } from "./book";
import { requestStatus, timestamps } from "../../constants/db";


export const bookRequests = pgTable("book_requests", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  bookId: integer("book_id").references(() => books.id, { onDelete: "set null" }),
  title: varchar("title", { length: 150 }).notNull(),
  status: requestStatus("status").default("pending").notNull(),
  ...timestamps,
});
