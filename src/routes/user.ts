import express from "express";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { ROLES } from "../constants/constant";
import { bodyValidate } from "../middlewares/bodyValidate";
import { updateProfileSchema } from "../validations/user";
import {
  accountDeletionController,
  getAllUsersController,
  getUserByIdController,
  updateProfileController,
} from "../controllers/user";
const router = express.Router();

router.delete(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  accountDeletionController
);

//update profile
router.patch(
  "/",
  authenticate,
  authorize([ROLES.USER]),
  bodyValidate(updateProfileSchema),
  updateProfileController
);

// get all users for admins
router.get(
  "/",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getAllUsersController
);

//get user by id for admins
router.get(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getUserByIdController
);

export default router;
