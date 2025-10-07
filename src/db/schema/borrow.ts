import { pgTable, serial, integer, date, pgEnum } from "drizzle-orm/pg-core";
import { users } from "./user";
import { books } from "./book";
import { borrowStatus, timestamps } from "../../constants/db";


export const borrows = pgTable("borrows", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  bookId: integer("book_id")
    .notNull()
    .references(() => books.id, { onDelete: "cascade" }),
  borrowDate: date("borrow_date").defaultNow(),
  dueDate: date("due_date").notNull(),
  returnDate: date("return_date"),
  status: borrowStatus("status").default("borrowed"),
  reminderSentAt: date("reminder_sent_at"),
  ...timestamps,
});
