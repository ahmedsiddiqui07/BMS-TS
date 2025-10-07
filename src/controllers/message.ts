import { successName } from "../constants/response";
import {
  sendMessage,
  getAllMessages,
  updateMessage,
} from "../services/message";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";

export const sendMessageController: ExpressHandler = async (req, res, next) => {
  try {
    const { chatId, message } = req.body;
    const senderId = req.user?.id;
    const result = await sendMessage({ chatId, senderId, message });
    return successResponse({res,message: successName.MESSAGESENT, payload:{ result },statusCode: 201});
  } catch (error) {
    console.log("Error in send message api", error);
    next(error);
  }
};

export const getAllMessagesController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const { cursor, limit } = req.query;
    const numCursor = parseInt(cursor as string, 10) || null;
    const numLimit = parseInt(limit as string, 10) || 10;
    const chatId = parseInt(req.params.chatId, 10);
    const result = await getAllMessages(chatId, { numCursor, numLimit });

    return successResponse({res, message:successName.FETCHEDMESSAGES,payload: { result },statusCode: 200});
  } catch (error) {
    console.error("Error in getAllBooks API:", error);
    next(error);
  }
};

export const updateMessageController: ExpressHandler = async (
  req,
  res,
  next
) => {
  try {
    const messageId = parseInt(req.params.id, 10);
    const senderId = req.user?.id;
    const { message } = req.body;
    const result = await updateMessage({ senderId, message, messageId });
    return successResponse({res, message:successName.MESSAGEUPDATE,payload: { result },statusCode: 200});
  } catch (error) {
    console.log("Error in update message api", error);
    next(error);
  }
};
