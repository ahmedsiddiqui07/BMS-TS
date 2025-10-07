import Joi from "joi";

export const updateBookRequestSchema = Joi.object({
  status: Joi.string()
    .valid("pending", "rejected", "fulfilled")
    .required()
    .messages({
      "any.only": "Status must be one of: pending, rejected, fulfilled",
      "string.empty": "Status field is required",
      "any.required": "Status field is required",
    }),
});
