import { and, desc, eq, lt, sql } from "drizzle-orm";
import { db } from "../db";
import { chats } from "../db/schema/chat";
import { getIO } from "../http-server";
import {
  MessageCreateInput,
  MessageUpdateInput,
  PaginationParams,
} from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";
import { ErrorName } from "../constants/response";
import { messages } from "../db/schema/message";
import { users } from "../db/schema/user";
import { Message } from "../types/type";

export const getAllMessages = async (
  chatId: number,
  { numCursor, numLimit }: PaginationParams
) => {
  const [chat] = await db
    .select()
    .from(chats)
    .where(eq(chats.id, chatId))
    .limit(1);
  if (!chat) {
    throw getErrorCode(ErrorName.CHATNOTFOUND);
  }

  const filters = [eq(messages.chatId, chatId)];
  if (numCursor !== null) {
    filters.push(lt(messages.id, numCursor));
  }

  const messageRows = await db
    .select({
      id: messages.id,
      chatId: messages.chatId,
      senderId: messages.senderId,
      message: messages.message,
      isRead: messages.isRead,
      createdAt: messages.createdAt,
      updatedAt: messages.updatedAt,
      userName: users.name,
    })
    .from(messages)
    .leftJoin(users, eq(messages.senderId, users.id))
    .where(and(...filters))
    .orderBy(desc(messages.createdAt))
    .limit(numLimit + 1);

  if (messageRows.length === 0) {
    return { actualData: [], nextCursor: null };
  }
  const hasMore = messageRows.length > numLimit;
  const actualData = hasMore ? messageRows.slice(0, numLimit) : messageRows;
  const nextCursor = hasMore ? actualData[actualData.length - 1].id : null;

  return { actualData, nextCursor };
};

export const sendMessage = async ({
  chatId,
  senderId,
  message,
}: MessageCreateInput): Promise<Message> => {
  const [chat] = await db
    .select()
    .from(chats)
    .where(eq(chats.id, chatId))
    .limit(1);

  if (!chat) {
    throw getErrorCode(ErrorName.CHATNOTFOUND);
  }

  if (chat.from !== senderId && chat.to !== senderId) {
    throw getErrorCode(ErrorName.NOTAPARTICIPANT);
  }

  const [newMessage] = await db
    .insert(messages)
    .values({
      chatId,
      senderId,
      message,
      isRead: false,
    })
    .returning();

  const io = getIO();
  io.to(`chat_${String(chat.id)}`).emit("newMessage", {
    message: newMessage,
    sender_id: senderId,
    chat_id: chat.id,
  });

  return newMessage;
};

export const updateMessage = async ({
  senderId,
  message,
  messageId,
}: MessageUpdateInput): Promise<Message> => {
  const [existingMessage] = await db
    .select()
    .from(messages)
    .where(eq(messages.id, messageId))
    .limit(1);

  if (!existingMessage) {
    throw getErrorCode(ErrorName.MESSAGENOTFOUND);
  }

  if (existingMessage.senderId !== senderId) {
    throw getErrorCode(ErrorName.CANTEDITMESSAGE);
  }

  const [updated] = await db
    .update(messages)
    .set({
      message,
      updatedAt: new Date(),
    })
    .where(eq(messages.id, messageId))
    .returning();
  return updated;
};
