import Joi from "joi";
import { passwordRule } from "./auth";

export const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(50).optional().messages({
    "string.min": "Name must be at least 2 characters",
    "string.max": "Name must not exceed 50 characters",
  }),
  email: Joi.string().email().optional().messages({
    "string.email": "Invalid email format",
  }),
  password: passwordRule.optional(),
}).min(1);
