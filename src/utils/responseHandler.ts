import { Response } from "express";
import { SuccessResponseArgs } from "../types/interface";

export const successResponse = ({
  res,
  message,
  payload = {},
  statusCode = 200,
}: SuccessResponseArgs): Response => {
  return res.status(statusCode).json({
    success: true,
    message,
    ...payload,
  });
};
