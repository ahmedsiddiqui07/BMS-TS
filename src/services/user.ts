import { and, desc, eq, ilike, ne, or } from "drizzle-orm";
import { ErrorName } from "../constants/response";
import { db } from "../db";
import { users } from "../db/schema/user";
import { getErrorCode } from "../utils/getErrorCode";
import { ROLES } from "../constants/constant";
import { roles } from "../db/schema/role";
import {
  AccountDeletionResponse,
  CurrentUser,
  GetAllInput,
  GetUserByIdResponse,
  GetUserInput,
  PaginatedResult,
  UpdatedUser,
  UpdateProfileInput,
} from "../types/interface";
import { hashPassword, paginateWithCount } from "../helper/helper";
import { User, UserUpdate } from "../types/type";

export const accountDeletion = async ({
  currentUserId,
  targetUserId,
}: GetUserInput): Promise<AccountDeletionResponse> => {
  if (currentUserId === targetUserId) {
    throw getErrorCode(ErrorName.CANTDELETEYOURSELF);
  }

  const existingUser = await db
    .select({ id: users.id, isActive: users.isActive, roleName: roles.name })
    .from(users)
    .innerJoin(roles, eq(users.roleId, roles.id))
    .where(eq(users.id, targetUserId))
    .limit(1);

  const user = existingUser[0];
  if (!user) throw getErrorCode(ErrorName.USERNOTFOUND);
  if (!user.isActive) throw getErrorCode(ErrorName.USERINACTIVE);

  if ([ROLES.ADMIN, ROLES.SUPER_ADMIN].includes(user.roleName as any)) {
    throw getErrorCode(ErrorName.FORBIDDEN);
  }

  await db
    .update(users)
    .set({ isActive: false, deletedAt: new Date() })
    .where(eq(users.id, targetUserId));

  return { id: targetUserId, deleted: true };
};

export const updateProfile = async (
  userId: number,
  { name, email, password }: UpdateProfileInput
): Promise<UpdatedUser> => {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  const user = existing[0];
  console.log("user:", user);
  if (!user) throw getErrorCode(ErrorName.USERNOTFOUND);

  if (email) {
    const emailExists = await db
      .select()
      .from(users)
      .where(and(eq(users.email, email), ne(users.id, userId)))
      .limit(1);

    if (emailExists.length > 0) {
      throw getErrorCode(ErrorName.USERALREADYEXISTS);
    }
  }
  const updateData: UserUpdate = {};
  if (name) updateData.name = name;
  if (email) updateData.email = email;
  if (password) updateData.password = await hashPassword(password);
  let updatedUser = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  if (Object.keys(updateData).length > 0) {
    const updated = await db
      .update(users)
      .set({ ...updateData, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning({
        id: users.id,
        name: users.name,
        email: users.email,
      });

    if (updated.length > 0) {
      updatedUser = updated[0];
    }
  }

  return updatedUser;
};
export const getAllUsers = async ({ page, limit, search }: GetAllInput):Promise<PaginatedResult<User>> => {
  const condition = search
    ? or(ilike(users.name, `%${search}%`), ilike(users.email, `%${search}%`))
    : undefined;

  return paginateWithCount(
    users,
    {
      id: users.id,
      name: users.name,
      email: users.email,
      isActive: users.isActive,
      roleName: roles.name,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    },
    {
      page,
      limit,
      condition,
      orderBy: desc(users.createdAt),
      join: { table: roles, on: eq(users.roleId, roles.id), type: "inner" },
    }
  );
};

export const getUserById = async (
  currentUser: CurrentUser,
  targetUserId: number
): Promise<GetUserByIdResponse> => {
  const existingUser = await db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      isActive: users.isActive,
      roleName: roles.name,
      roleIsActive: roles.isActive,
    })
    .from(users)
    .innerJoin(roles, eq(users.roleId, roles.id))
    .where(eq(users.id, targetUserId))
    .limit(1);

  const user = existingUser[0];

  if (!user) throw getErrorCode(ErrorName.USERNOTFOUND);
  if (!user.isActive) throw getErrorCode(ErrorName.USERINACTIVE);

  if (currentUser.roleName === ROLES.ADMIN) {
    if (
      currentUser.id !== targetUserId &&
      [ROLES.ADMIN, ROLES.SUPER_ADMIN].includes(user.roleName as any)
    ) {
      throw getErrorCode(ErrorName.FORBIDDEN);
    }
  }
  return user;
};
