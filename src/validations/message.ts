import Joi from "joi";

export const sendMessageSchema = Joi.object({
  chatId: Joi.number().integer().required(),
  message: Joi.string().min(1).max(1000).required(),
});

export const updateMessageSchema = Joi.object({
  message: Joi.string().trim().min(1).max(1000).required(),
});

export const getAllSchema = Joi.object({
  cursor: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).max(100).optional(),
});



