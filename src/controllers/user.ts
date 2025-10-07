import { successName } from "../constants/response";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";
import {
  updateProfile,
  getAllUsers,
  getUserById,
  accountDeletion,
} from "../services/user";

// Delete User
export const accountDeletionController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const currentUserId = req.user!.id;
    const targetUserId = parseInt(req.params.id, 10);
    const result = await accountDeletion({ currentUserId, targetUserId });
    return successResponse({
      res,
      message: successName.ACCOUNTDELETED,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("Error in account Deletion Api", error);
    next(error);
  }
};

export const updateProfileController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const result = await updateProfile(req.user!.id, req.body);
    return successResponse({
      res,
      message: successName.UPDATEUSER,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("Error in update profile Api", error);
    next(error);
  }
};
//get all users

export const getAllUsersController: ExpressHandler = async (req, res, next) => {
  try {
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit
      ? parseInt(req.query.limit as string, 10)
      : 10;
    const search = (req.query.search as string) || "";
    const result = await getAllUsers({ page, limit, search });
    return successResponse({
      res,
      message: successName.FETCHEDUSERS,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("Error get all users Api", error);
    next(error);
  }
};

export const getUserByIdController: ExpressHandler = async (req, res, next) => {
  try {
    const targetUserId = parseInt(req.params.id, 10);
    const result = await getUserById(req.user!, targetUserId);
    return successResponse({
      res,
      message: successName.FETCHEDUSER,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("Error in get users by id Api", error);
    next(error);
  }
};
