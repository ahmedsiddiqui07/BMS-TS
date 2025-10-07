import { successName } from "../constants/response";
import {
  getAllBookRequests,
  updateBookRequest,
  getBookRequestById,
} from "../services/bookRequest";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";

export const getAllBookRequestsController: ExpressHandler = async (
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
    const result = await getAllBookRequests({ page, limit, search });
    return successResponse({
      res,
      message: successName.FETCHEDBOOKREQUESTS,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in getAllBookRequests API:", error);
    next(error);
  }
};

export const updateBookRequestController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const bookRequestId = parseInt(req.params.id, 10);
    const result = await updateBookRequest(bookRequestId, req.body.status);
    return successResponse({
      res,
      message: successName.UPDATEBOOKREQUEST,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in updateBookRequest API:", error);
    next(error);
  }
};

export const getBookRequestByIdController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const bookRequestId = parseInt(req.params.id, 10);
    const result = await getBookRequestById(bookRequestId);
    return successResponse({
      res,
      message: successName.FETCHEDBOOKREQUEST,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in getBookRequestById API:", error);
    next(error);
  }
};
