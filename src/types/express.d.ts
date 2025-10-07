import { Request, Response, NextFunction } from "express";
import { CurrentUser } from "./interface";

// Generic Middleware type
export type ErrorMiddleware<Req = Request, Res = Response> = (
  err: AppError | Error,
  req: Req,
  res: Res,
  next: NextFunction
) => any;

// Generic Route Handler type
export type ExpressHandler<Req = Request, Res = Response> = (
  req: Req,
  res: Res,
  next: NextFunction
) => any;

// Module augmentation for Express Request
declare module "express-serve-static-core" {
  interface Request {
    user: CurrentUser
  }
}
