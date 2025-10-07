import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { jwtConfig, mailConfig } from "../config/env";
import {
  JwtPayload,
  MailData,
  OffsetPaginationParams,
  PaginatedResult,
} from "../types/interface";
import { email } from "../config/email";
import { db } from "../db";
import { sql } from "drizzle-orm";
import { SentMessageInfo } from "nodemailer";

export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
};

export const comparePassword = async (
  password: string,
  hashedPass: string
): Promise<boolean> => {
  try {
    return await bcrypt.compare(password, hashedPass);
  } catch (err) {
    console.error("bcrypt compare error:", err);
    return false;
  }
};

export const generateAccessToken = async (userId: number): Promise<string> => {
  const payload: JwtPayload = { id: userId };
  const options: SignOptions = { expiresIn: jwtConfig.expires };
  return jwt.sign(payload, jwtConfig.secretKey, options);
};

export const generateRefreshToken = async (userId: number): Promise<string> => {
  const payload: JwtPayload = { id: userId };
  const options: SignOptions = { expiresIn: jwtConfig.refreshExpires };
  return jwt.sign(payload, jwtConfig.refreshTokenSecret, options);
};

export const sendEmail = async ({ to, subject, body, data }: MailData) : Promise<SentMessageInfo>=> {
  try {
    const mailOptions = {
      from: `"Book Management System" <${mailConfig.from}>`,
      to,
      subject,
      text: body || "Please view this email in HTML format",
      html: data,
    };
    await email(mailOptions);
  } catch (err) {
    console.error("Error sending email:", err);
    throw "Error sending email";
  }
};

export const paginateWithCount = async <T>(
  table: any,
  columns: any,
  {
    page,
    limit,
    condition,
    orderBy,
    join
  }: OffsetPaginationParams
): Promise<PaginatedResult<T>> => {
  const offset = (page - 1) * limit;
  const [{ count }] = await db
    .select({ count: sql<number>`COUNT(*)` })
    .from(table)
    .where(condition ?? sql`true`);

  let baseQuery: any = db.select(columns).from(table);

  if (join) {
    baseQuery =
      join.type === "inner"
        ? baseQuery.innerJoin(join.table, join.on)
        : baseQuery.leftJoin(join.table, join.on);
  }

  if (condition) {
    baseQuery = baseQuery.where(condition);
  }

  const rows = await baseQuery
    .orderBy(orderBy ?? sql`1`)
    .limit(limit)
    .offset(offset);

  return {
    data: rows,
    totalCount: Number(count),
    totalPages: Math.ceil(Number(count) / limit),
    currentPage: page,
  };
};
