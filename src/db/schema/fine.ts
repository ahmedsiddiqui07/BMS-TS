import { pgTable, serial, integer, numeric, pgEnum } from "drizzle-orm/pg-core";
import { fineStatus, timestamps } from "../../constants/db";
import { borrows } from "./borrow";



export const fines = pgTable("fines", {
  id: serial("id").primaryKey(),
  borrowId: integer("borrow_id")
    .notNull()
    .references(() => borrows.id, { onDelete: "cascade" }),
  amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
  status: fineStatus("status").default("unpaid"),
  ...timestamps,
});
