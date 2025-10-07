import { SQL } from "drizzle-orm";
import { JwtExpires, RequestStatus, User } from "./type";
import { Response } from "express";
import { AnyPgColumn, AnyPgTable } from "drizzle-orm/pg-core";


export interface AppConfig {
  nodeEnv: string;
  port: number;
  host: string;
}

export interface DatabaseConfig {
  user: string;
  host: string;
  name: string;
  password: string;
  port: number;
}

export interface JWTConfig {
  secretKey: string;
  expires: JwtExpires;
  refreshTokenSecret: string;
  refreshExpires: JwtExpires;
}

export interface MailConfig {
  host: string;
  port: number;
  from: string;
  auth: string | null;
}

export interface GoogleConfig {
  clientId: string;
  clientSecret: string;
  callbackUrl: string;
}

export interface Config {
  app: AppConfig;
  database: DatabaseConfig;
  jwt: JWTConfig;
  mail: MailConfig;
  google: GoogleConfig;
}

export interface JwtPayload {
  id: number;
}

export interface ErrorDetails {
  message: string;
  statusCode: number;
}

export interface MailData {
  to: string;
  subject: string;
  body?: string;
  data?: string;
}

export interface CurrentUser {
  id: number;
  roleName: string;
}

export interface UserInstance {
  id: number;
  provider_id: string;
  oauth_provider: string;
  name: string;
  email: string;
  role_id: number;
  is_active: boolean;
}

export interface BaseAuthInput {
  email: string;
  password: string;
}

export interface RegisterInput extends BaseAuthInput {
  name: string;
}
export interface AuthResponse {
  user: User;
  accessToken: string;
  refreshToken: string;
}
export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface GetUserInput {
  currentUserId: number;
  targetUserId: number;
}
export interface UpdateProfileInput {
  name?: string;
  email?: string;
  password?: string;
}

export interface CreateBookInput {
  title: string;
  author: string;
  stock: number;
}

export interface UpdateBookInput {
  id: number;
  body: {
    title?: string;
    author?: string;
    stock?: number;
    is_available?: boolean;
    is_active?: boolean;
  };
  role: string;
}

export interface GetAllInput {
  page: number;
  limit: number;
  search: string;
}
export interface BaseMessageInput {
  senderId: number;
  message: string;
}

export interface MessageCreateInput extends BaseMessageInput {
  chatId: number;
}

export interface MessageUpdateInput extends BaseMessageInput {
  messageId: number;
}

export interface PaginationParams {
  numCursor: number | null;
  numLimit: number;
}

export interface UserInfo {
  [userId: string]: string;
}

export interface UserRooms {
  [socketId: string]: Set<string>;
}

export interface JoinRoomInput {
  chatId: string;
  userId: string;
}

export interface DeleteBookResponse {
  id: number;
  title: string;
}

export interface UpdateBookRequestResponse {
  id: number;
  title: string;
  status: RequestStatus;
  updated_at: Date;
}

export interface ChatUser {
  id: number;
  name: string;
}

export interface ChatWithDetails {
  id: number;
  from: ChatUser;
  to: ChatUser;
}
export interface AccountDeletionResponse {
  id: number;
  deleted: boolean;
}

export interface UpdatedUser {
  id: number;
  name: string;
  email: string;
}
export interface GetUserByIdResponse {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
  roleName: string;
  roleIsActive: boolean;
}

export interface JoinConfig {
  table: any;
  on: any;
  type?: "inner" | "left";
}


export interface OffsetPaginationParams {
  page: number;
  limit: number;
  condition?: SQL | undefined;
  orderBy?: SQL | undefined;
  join?: JoinConfig;
}

export interface PaginatedResult<T> {
  data: T[];
  totalCount: number;
  totalPages: number;
  currentPage: number;
}

export interface SentMessageInfo {
  accepted: string[];
  rejected: string[];
  envelopeTime: number;
  messageTime: number;
  messageSize: number;
  response: string;  
  envelope: object;
  messageId: string;
}

export interface SuccessResponseArgs {
  res: Response;
  message: string;
  payload?: Record<string, unknown>;
  statusCode?: number;
}
export interface SeedUniqueRecordsArgs<T extends Record<string, any>> {
  table: AnyPgTable;
  uniqueColumn: AnyPgColumn;
  records: T[];
}
