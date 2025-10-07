import { alias } from "drizzle-orm/pg-core";
import { users } from "../db/schema/user";

export const ROLES = {
  USER: "user",
  LIBRARIAN: "librarian",
  ADMIN: "admin",
  SUPER_ADMIN: "super_admin",
};

export const REQUEST_STATUS = {
  PENDING: "pending",
  REJECTED: "rejected",
  FULFILLED: "fulfilled",
} as const;

export const RATE_LIMIT = {
  WINDOW_MS: 2 * 60 * 1000,
  MAX_REQUESTS: 200,
  MESSAGE: {
    success: false,
    message: "Too many requests from this IP, please try again later.",
  },
};

export const ReturnDays = 7;
export const finePerDay = 50;
export const msPerDay = 1000 * 60 * 60 * 24;

export const fromUser = alias(users, "fromUser");
export const toUser = alias(users, "toUser");

export const allowedPairs = [
  ["user", "librarian"],
  ["librarian", "user"],
];