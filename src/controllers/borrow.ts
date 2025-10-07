import { successName } from "../constants/response";
import {
  borrowBook,
  returnBorrowBook,
  getAllBorrows,
  getBorrowById,
} from "../services/borrow";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";

export const borrowBookController: ExpressHandler = async (req, res, next) => {
  try {
    const bookId = parseInt(req.params?.id, 10);
    const userId = req.user!.id;
    const result = await borrowBook(userId, bookId);
    const messageKey =
      result.type === "borrowed"
        ? successName.BORROWEDBOOK
        : successName.BOOKREQUESTRECORDED;
    return successResponse({
      res,
      message: messageKey,
      payload: { result },
      statusCode: 201,
    });
  } catch (error) {
    console.error("Error in borrowBook API:", error);
    next(error);
  }
};

export const returnBorrowBookController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const bookId = parseInt(req.params?.id);
    const userId = req.user!.id;
    const result = await returnBorrowBook(userId, bookId);

    return successResponse({
      res,
      message:
        result.status === "late"
          ? successName.LATERETURN
          : successName.RETURNEDBOOK,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in returnBook API:", error);
    next(error);
  }
};

export const getAllBorrowsController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const search = (req.query.search as string) || "";

    const result = await getAllBorrows({ page, limit, search });

    return successResponse(
      {res,
      message:successName.FETCHEDBORROWRECORDS,
      payload:{ result },
      statusCode:200}
    );
  } catch (error) {
    console.error("Error in getAllBorrows API:", error);
    next(error);
  }
};

export const getBorrowByIdController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const borrowId = parseInt(req.params?.id, 10);
    const result = await getBorrowById(borrowId);
    return successResponse(
      {res,
      message:successName.FETCHEDBORROWRECORD,
      payload:{ result },
      statusCode:200}
    );
  } catch (error) {
    console.error("Error in getBorrowsById API:", error);
    next(error);
  }
};
