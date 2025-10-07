import { InferSelectModel } from "drizzle-orm";
import { REQUEST_STATUS, ROLES } from "../constants/constant";
import { users } from "../db/schema/user";
import { messages } from "../db/schema/message";
import { books } from "../db/schema/book";
import { bookRequests } from "../db/schema/bookRequest";
import { borrows } from "../db/schema/borrow";
import { chats } from "../db/schema/chat";
import { VerifyCallback } from "passport-google-oauth20";
import { Profile } from "passport";
import { Request } from "express";

export type JwtExpires =
  | "1s"
  | "10s"
  | "30s"
  | "1m"
  | "10m"
  | "30m"
  | "1h"
  | "2h"
  | "6h"
  | "1d"
  | "7d"
  | "30d";

export type Role = (typeof ROLES)[keyof typeof ROLES];

export type RequestStatus =
  (typeof REQUEST_STATUS)[keyof typeof REQUEST_STATUS];

export type User = typeof users.$inferSelect;
export type Message = typeof messages.$inferSelect;

export type UserUpdate = Partial<User>;
export type Book = typeof books.$inferSelect;
export type BookRequest = typeof bookRequests.$inferSelect;
export type Borrow = typeof borrows.$inferSelect;
export type Chat = typeof chats.$inferSelect;

export type BorrowBookResponse =
  | { type: "borrowed"; borrowedBook: Borrow }
  | { type: "requested" };

export type MessageRow = Pick<
  InferSelectModel<typeof messages>,
  | "id"
  | "chatId"
  | "senderId"
  | "message"
  | "isRead"
  | "createdAt"
  | "updatedAt"
>;

export type LastMessageMap = Record<number, MessageRow>;
export type GoogleVerifyFn = (
  req: Request & {
    user?: any;
    session?: any;
  },
  accessToken: string,
  refreshToken: string,
  profile: Profile,
  done: VerifyCallback
) => void | Promise<void>;
