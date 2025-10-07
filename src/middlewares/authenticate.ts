import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/env";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { ExpressHandler } from "../types/express";
import { CurrentUser, JwtPayload } from "../types/interface";

export const authenticate: ExpressHandler = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return next(getErrorCode(ErrorName.UNAUTHORIZED));
    }

    const token = authHeader.split(" ")[1] || authHeader;

    const decoded = jwt.verify(token, jwtConfig.secretKey) as CurrentUser;

    if (!decoded.id) {
      return next(getErrorCode(ErrorName.UNAUTHORIZED));
    }
    req.user = decoded;
    next();
  } catch (error) {
    console.error("Auth error:", error);
    return next(getErrorCode(ErrorName.UNAUTHORIZED));
  }
};

// export const fakeAuth:ExpressHandler = (req, res, next) => {
//   const fakeUserId = req.headers["x-user-id"];
//   if (fakeUserId) {
//     req.user = { id: parseInt(fakeUserId as string, 10) , roleName:"user"};
//   }
//   next();
// };
