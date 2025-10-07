const Joi = require("joi");

const nameValidation = Joi.string()
  .min(2)
  .max(50)
  .pattern(/^[A-Za-z\s]+$/)
  .messages({
    "string.pattern.base": "Name must only contain letters and spaces",
    "string.empty": "Name cannot be empty",
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name cannot exceed 50 characters",
  });

export const createBookSchema = Joi.object({
  title: nameValidation.required().messages({
    "any.required": "Title is required",
  }),
  author: nameValidation.required().messages({
    "any.required": "Author is required",
  }),
  stock: Joi.number().integer().required().messages({
    "number.base": "Stock quantity must be a number",
    "number.integer": "Stock quantity must be an integer",
    "any.required": "Stock is required",
  }),
});

export const updateBookSchema = Joi.object({
  title: nameValidation.optional(),
  author: nameValidation.optional(),
  stock: Joi.number().integer().optional().messages({
    "number.base": "Stock quantity must be a number",
    "number.integer": "Stock quantity must be an integer",
  }),
  is_available: Joi.boolean().optional(),
  is_active: Joi.boolean().optional(),
})
  .or("title", "author", "stock", "is_available", "is_active")
  .messages({
    "object.missing": "At least one field must be provided",
  });
