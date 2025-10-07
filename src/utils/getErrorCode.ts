import { ErrorName, errorType } from "../constants/response";
import AppError from "./appError";


export const getErrorCode = (errorName: ErrorName): AppError => {
  const errorObj = errorType[errorName];
  return new AppError(errorObj.message, errorObj.statusCode);
};
