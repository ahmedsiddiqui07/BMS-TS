import express from "express";
import { getAllSchema } from "../validations/message";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { bodyValidate } from "../middlewares/bodyValidate";
import { ROLES } from "../constants/constant";
import { createChatController, getAllChatsController, getChatByIdController } from "../controllers/chat";

const router = express.Router();

router.post(
  "/:id",
  authenticate,
  authorize([ROLES.LIBRARIAN, ROLES.USER]),
    createChatController
);

router.get(
  "/:id",
  authenticate,
  authorize([ROLES.LIBRARIAN, ROLES.USER]),
    getChatByIdController
);

router.get(
  "/",
  authenticate,
  authorize([ROLES.LIBRARIAN, ROLES.USER]),
  bodyValidate(getAllSchema),
    getAllChatsController
);

export default router;
