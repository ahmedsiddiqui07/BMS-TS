import express from "express";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { bodyValidate } from "../middlewares/bodyValidate";
import { createBookSchema, updateBookSchema } from "../validations/book";
import { ROLES } from "../constants/constant";
import {
  createBookController,
  deleteBookController,
  getAllBooksController,
  getBookByIdController,
  updateBookController,
} from "../controllers/book";

const router = express.Router();

//create book
router.post(
  "/",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  bodyValidate(createBookSchema),
  createBookController
);

//update book
router.patch(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN, ROLES.LIBRARIAN]),
  bodyValidate(updateBookSchema),
  updateBookController
);

//delete book
router.delete(
  "/:id",
  authenticate,
  authorize([ROLES.ADMIN, ROLES.SUPER_ADMIN]),
  deleteBookController
);

//get all books
router.get("/", authenticate, getAllBooksController);

// //get book by id
router.get("/:id", authenticate, getBookByIdController);

export default router;
