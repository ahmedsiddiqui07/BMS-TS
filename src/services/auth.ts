import { eq } from "drizzle-orm";
import { ErrorName } from "../constants/response";
import { db } from "../db";
import { users } from "../db/schema/user";
import {
  hashPassword,
  comparePassword,
  generateAccessToken,
  generateRefreshToken,
} from "../helper/helper";
import {
  AuthResponse,
  BaseAuthInput,
  RegisterInput,
  TokenResponse,
} from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";

export const register = async ({
  name,
  email,
  password,
}: RegisterInput): Promise<AuthResponse> => {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);

  if (existing.length > 0) {
    throw getErrorCode(ErrorName.USERALREADYEXISTS);
  }
  const hashedPassword = await hashPassword(password);

  const inserted = await db
    .insert(users)
    .values({
      name,
      email,
      password: hashedPassword,
      roleId: 1,
      isActive: true,
    })
    .returning();

  const user = inserted[0];
  const accessToken = await generateAccessToken(user.id);
  const refreshToken = await generateRefreshToken(user.id);

  return { user, accessToken, refreshToken };
};

export const login = async ({
  email,
  password,
}: BaseAuthInput): Promise<AuthResponse> => {
  const existingUser = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  if (existingUser.length === 0) throw getErrorCode(ErrorName.USERNOTFOUND);

  const user = existingUser[0];
  const matched = await comparePassword(password, user.password!);

  if (!matched) throw getErrorCode(ErrorName.INVALIDCREDENTIALS);

  const accessToken = await generateAccessToken(user.id);
  const refreshToken = await generateRefreshToken(user.id);

  return { user, accessToken, refreshToken };
};

export const googleLogin = async (userId: number): Promise<TokenResponse> => {
  const accessToken = await generateAccessToken(userId);
  const refreshToken = await generateRefreshToken(userId);

  return { accessToken, refreshToken };
};
