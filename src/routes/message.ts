import express from "express";

import { authorize } from "../middlewares/authorize";
import { authenticate } from "../middlewares/authenticate";
import { bodyValidate } from "../middlewares/bodyValidate";
import {
  getAllSchema,
  sendMessageSchema,
  updateMessageSchema,
} from "../validations/message";
import { ROLES } from "../constants/constant";
import {
  getAllMessagesController,
  sendMessageController,
  updateMessageController,
} from "../controllers/message";
const router = express.Router();

router.post(
  "/",
  authenticate,
  // fakeAuth,
  authorize([ROLES.USER, ROLES.LIBRARIAN]),
  bodyValidate(sendMessageSchema),
  sendMessageController
);

router.patch(
  "/:id",
  authenticate,
  authorize([ROLES.USER, ROLES.LIBRARIAN]),
  bodyValidate(updateMessageSchema),
  updateMessageController
);

router.get(
  "/:chatId",
  authenticate,
  authorize([ROLES.USER, ROLES.LIBRARIAN]),
  bodyValidate(getAllSchema),
  getAllMessagesController
);
export default router;
