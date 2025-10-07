import { ObjectSchema } from "joi";

import { ExpressHandler } from "../types/express";

export const bodyValidate = (schema: ObjectSchema): ExpressHandler => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      const errors = error.details.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return next((JSON.stringify(errors), 400));
    }
    next();
  };
};
