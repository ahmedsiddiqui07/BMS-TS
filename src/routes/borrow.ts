import express from "express";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { ROLES } from "../constants/constant";
import {
  borrowBookController,
  getAllBorrowsController,
  getBorrowByIdController,
  returnBorrowBookController,
} from "../controllers/borrow";
const router = express.Router();

// Borrow a book
router.post(
  "/:id",
  authenticate,
  authorize([ROLES.USER]),
  borrowBookController
);

// Return a book
router.patch(
  "/:id/return",
  authenticate,
  authorize([ROLES.USER]),
  returnBorrowBookController
);

// // Get all  borrows
router.get(
  "/",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getAllBorrowsController
);

router.get(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  getBorrowByIdController
);
export default router;
