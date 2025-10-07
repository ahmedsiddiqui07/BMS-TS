import { pgEnum, timestamp } from "drizzle-orm/pg-core";

export const fineStatus = pgEnum("fine_status", ["unpaid", "paid"]);
export const borrowStatus = pgEnum("borrow_status", [
  "borrowed",
  "returned",
  "late",
]);
export const requestStatus = pgEnum("request_status", [
  "pending",
  "fulfilled",
  "rejected",
]);

export const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
};
