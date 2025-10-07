import express from "express";
import authRoutes from "./auth"
import bookRoutes from "./book"
import userRoutes from "./user";
import bookRequestRoutes from "./bookRequest"
import borrowRoutes from "./borrow"
import messageRoutes from "./message"
import chatRoutes from "./chat"

const router = express.Router();

router.use("/v1/auth", authRoutes);
router.use("/v1/books", bookRoutes);
router.use("/v1/users", userRoutes);
router.use("/v1/book-requests", bookRequestRoutes);
router.use("/v1/borrows", borrowRoutes);
router.use("/v1/chats", chatRoutes);
router.use("/v1/messages", messageRoutes);

export default router;
