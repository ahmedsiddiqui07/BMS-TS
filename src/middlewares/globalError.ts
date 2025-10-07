import AppError from "../utils/appError";
import { ErrorMiddleware } from "../types/express";

export const globalErrorHandler: ErrorMiddleware = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      status: err.status,
      message: err.message,
    });
  }

  console.error("Unexpected Error:", err);

  return res.status(500).json({
    success: false,
    status: "error",
    message: "Something went wrong!",
  });
};
