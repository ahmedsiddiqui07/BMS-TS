import express from "express";
import { authorize } from "../middlewares/authorize";
import { authenticate } from "../middlewares/authenticate";
import { ROLES } from "../constants/constant";
import { bodyValidate } from "../middlewares/bodyValidate";
import { updateBookRequestSchema } from "../validations/bookRequest";
import {
  getAllBookRequestsController,
  getBookRequestByIdController,
  updateBookRequestController,
} from "../controllers/bookRequest";

const router = express.Router();

router.get(
  "/",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getAllBookRequestsController
);
router.patch(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  bodyValidate(updateBookRequestSchema),
  updateBookRequestController
);

router.get(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getBookRequestByIdController
);

export default router;
