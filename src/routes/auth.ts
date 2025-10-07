import express from "express";
import passport from "passport";
import { bodyValidate } from "../middlewares/bodyValidate";
import { loginSchema, registerSchema } from "../validations/auth";
import {
  googleLoginController,
  loginController,
  registerController,
} from "../controllers/auth";

const router = express.Router();

//register
router.post("/register", bodyValidate(registerSchema), registerController);

//login
router.post("/login", bodyValidate(loginSchema), loginController);

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "/login",
  }),
  googleLoginController
);
export default router;
