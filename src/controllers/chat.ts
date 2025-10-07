import { ExpressHandler } from "../types/express";
import { createChat, getAllChats, getChatById } from "../services/chat";
import { successResponse } from "../utils/responseHandler";
import { successName } from "../constants/response";

export const createChatController: ExpressHandler = async (req, res, next) => {
  try {
    const toId = parseInt(req.params.id, 10);
    const currentUser = req.user;
    const result = await createChat(currentUser, toId);
    return successResponse({
      res,
      message: successName.CHATCREATED,
      payload: { result },
      statusCode: 201,
    });
  } catch (error) {
    console.log("Error in create chat api", error);
    next(error);
  }
};

export const getAllChatsController: ExpressHandler = async (req, res, next) => {
  try {
    const { cursor, limit } = req.query;
    const numCursor = parseInt(cursor as string) || null;
    const numLimit = parseInt(limit as string) || 10;
    const userId = req.user!.id;
    const result = await getAllChats(userId, { numCursor, numLimit });
    return successResponse({
      res,
      message: successName.FETCHEDCHATS,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("error in get all chats api", error);
    next(error);
  }
};

export const getChatByIdController: ExpressHandler = async (req, res, next) => {
  try {
    const chatId = parseInt(req.params.id, 10);
    const userId = req.user!.id;
    const result = await getChatById(userId, chatId);
    return successResponse({
      res,
      message: successName.FETCHEDCHAT,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.log("Error in get chat by id api", error);
    next(error);
  }
};
