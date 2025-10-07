import { users } from "../db/schema/user";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { db } from "../db";
import { roles } from "../db/schema/role";
import { eq } from "drizzle-orm";
import { ExpressHandler } from "../types/express";
import { Role } from "../types/type";

export const authorize = (allowedRoles: string[] = []): ExpressHandler => {
  return async (req, res, next) => {
    try {
      if (!req.user?.id) {
        return next(getErrorCode(ErrorName.UNAUTHORIZED));
      }

      const userWithRole = await db
        .select({
          id: users.id,
          roleId: users.roleId,
          roleName: roles.name,
          roleIsActive: roles.isActive,
        })
        .from(users)
        .innerJoin(roles, eq(users.roleId, roles.id))
        .where(eq(users.id, req.user.id))
        .limit(1);

      const user = userWithRole[0];
      if (!user) {
        return next(getErrorCode(ErrorName.USERNOTFOUND));
      }

      if (!user.roleName || !allowedRoles.includes(user.roleName as Role)) {
        return next(getErrorCode(ErrorName.FORBIDDEN));
      }

      if (!user.roleIsActive) {
        return next(getErrorCode(ErrorName.ROLEINACTIVE));
      }
      req.user.roleName = user.roleName;
      next();
    } catch (error) {
      console.error("Authorize error:", error);
      return next(getErrorCode(ErrorName.UNAUTHORIZED));
    }
  };
};
