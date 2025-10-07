import { pgTable, serial, integer, text, boolean } from "drizzle-orm/pg-core";
import { chats } from "./chat";
import { users } from "./user";
import { timestamps } from "../../constants/db";
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  chatId: integer("chat_id")
    .notNull()
    .references(() => chats.id),
  senderId: integer("sender_id")
    .notNull()
    .references(() => users.id),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  ...timestamps,
});
