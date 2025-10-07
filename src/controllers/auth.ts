import { successName } from "../constants/response";
import { register, login, googleLogin } from "../services/auth";
import { ExpressHandler } from "../types/express";
import { successResponse } from "../utils/responseHandler";

export const registerController: ExpressHandler = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const result = await register({ name, email, password });
    return successResponse({
      res,
      message: successName.REGISTER,
      payload: { result },
      statusCode: 201,
    });
  } catch (error) {
    console.error("Error in register API:", error);
    next(error);
  }
};

export const loginController: ExpressHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await login({ email, password });
    return successResponse({
      res,
      message: successName.LOGIN,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in login API:", error);
    next(error);
  }
};

export const googleLoginController: ExpressHandler = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await googleLogin(userId);
    return successResponse({
      res,
      message: successName.LOGIN,
      payload: { result },
      statusCode: 200,
    });
  } catch (error) {
    console.error("Error in Google login API:", error);
    next(error);
  }
};
