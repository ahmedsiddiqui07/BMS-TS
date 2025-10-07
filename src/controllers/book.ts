import { successName } from "../constants/response";
import {
  createBook,
  updateBook,
  deleteBook,
  getAllBooks,
  getBookById,
} from "../services/book";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";

export const createBookController: ExpressHandler = async (req, res, next) => {
  try {
    const { title, author, stock } = req.body;
    const book = await createBook({ title, author, stock });
    return successResponse({
      res,
      message: successName.BOOKCREATED,
      payload: { book },
      statusCode: 201,
    });
  } catch (error) {
    console.error("Error in createBook API:", error);
    next(error);
  }
};

export const updateBookController: ExpressHandler = async (req, res, next) => {
  try {
    const book = await updateBook({
      id: parseInt(req.params.id, 10),
      body: req.body,
      role: req.user!.roleName,
    });
    return successResponse({
      res,
      message: successName.UPDATEBOOK,
      payload: { book },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in updateBook API:", error);
    next(error);
  }
};

export const deleteBookController: ExpressHandler = async (req, res, next) => {
  try {
    const bookId = parseInt(req.params.id, 10);
    const result = await deleteBook(bookId);
    return successResponse({
      res,
      message: successName.BOOKDELETED,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in deleteBook API:", error);
    next(error);
  }
};

export const getAllBooksController: ExpressHandler = async (req, res, next) => {
  try {
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const search = (req.query.search as string) || "";
    const result = await getAllBooks({ page, limit, search });

    return successResponse({
      res,
      message: successName.FETCHEDBOOKS,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in getAllBooks API:", error);
    next(error);
  }
};

export const getBookByIdController: ExpressHandler = async (req, res, next) => {
  try {
    const bookId = parseInt(req.params.id, 10);
    const book = await getBookById(bookId);
    return successResponse({
      res,
      message: successName.FETCHEDBOOK,
      payload: { book },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in getBookById API:", error);
    next(error);
  }
};
