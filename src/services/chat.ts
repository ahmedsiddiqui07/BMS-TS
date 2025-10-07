import { and, desc, eq, inArray, lt, or, sql } from "drizzle-orm";
import { ErrorName } from "../constants/response";
import { db } from "../db";
import { users } from "../db/schema/user";
import {
  ChatWithDetails,
  CurrentUser,
  PaginationParams,
} from "../types/interface";
import { getErrorCode } from "../utils/getErrorCode";
import { chats } from "../db/schema/chat";
import { roles } from "../db/schema/role";
import { allowedPairs, fromUser, toUser } from "../constants/constant";
import { messages } from "../db/schema/message";
import { Chat, LastMessageMap } from "../types/type";

export const createChat = async (
  currentUser: CurrentUser,
  toId: number
): Promise<Chat> => {
  const fromId = currentUser.id;
  if (fromId === toId) throw getErrorCode(ErrorName.CANTCREATECHAT);

  const [existingUser] = await db
    .select({
      id: users.id,
      roleId: users.roleId,
      roleName: roles.name,
      roleIsActive: roles.isActive,
    })
    .from(users)
    .innerJoin(roles, eq(users.roleId, roles.id))
    .where(and(eq(users.id, toId), eq(users.isActive, true)))
    .limit(1);

  if (!existingUser) {
    throw getErrorCode(ErrorName.USERNOTFOUND);
  }

  const fromRole = currentUser.roleName;
  const toRole = existingUser.roleName;
  if (!allowedPairs.some(([a, b]) => fromRole === a && toRole === b)) {
    throw getErrorCode(ErrorName.CHATNOTALLOWED);
  }

  const [existingChat] = await db
    .select()
    .from(chats)
    .where(
      or(
        and(eq(chats.from, fromId), eq(chats.to, toId)),
        and(eq(chats.from, toId), eq(chats.to, fromId))
      )
    )
    .limit(1);

  if (existingChat) {
    throw getErrorCode(ErrorName.CHATALREADYEXISTS);
  }

  const [chat] = await db
    .insert(chats)
    .values({
      from: fromId,
      to: toId,
    })
    .returning();

  return chat;
};

export const getAllChats = async (
  userId: number,
  { numCursor, numLimit }: PaginationParams
) => {
  const filters = [or(eq(chats.from, userId), eq(chats.to, userId))];
  if (numCursor !== null) {
    filters.push(lt(chats.id, numCursor));
  }

  const chatRows = await db
    .select({
      id: chats.id,
      from: chats.from,
      to: chats.to,
      createdAt: chats.createdAt,
      fromUserId: fromUser.id,
      fromUserName: fromUser.name,
      toUserId: toUser.id,
      toUserName: toUser.name,
    })
    .from(chats)
    .leftJoin(fromUser, eq(chats.from, fromUser.id))
    .leftJoin(toUser, eq(chats.to, toUser.id))
    .where(and(...filters))
    .orderBy(desc(chats.createdAt))
    .limit(numLimit + 1);

  if (chatRows.length === 0) {
    return { actualData: [], nextCursor: null };
  }

  const chatIds = chatRows.map((chat) => chat.id);

  const lastMessages = await db
    .select({
      id: messages.id,
      chatId: messages.chatId,
      message: messages.message,
      senderId: messages.senderId,
      isRead: messages.isRead,
      createdAt: messages.createdAt,
      updatedAt: messages.updatedAt,
    })
    .from(messages)
    .where(
      inArray(
        messages.id,
        db
          .select({ lastId: sql<number>`MAX(${messages.id})` })
          .from(messages)
          .where(inArray(messages.chatId, chatIds))
          .groupBy(messages.chatId)
      )
    );

  const lastMessageMap: LastMessageMap = {};
  for (const msg of lastMessages) {
    lastMessageMap[msg.chatId] = msg;
  }

  const chatData = chatRows.map((chat) => ({
    id: chat.id,
    from: { id: chat.fromUserId, name: chat.fromUserName },
    to: { id: chat.toUserId, name: chat.toUserName },
    createdAt: chat.createdAt,
    lastMessage: lastMessageMap[chat.id] || null,
  }));

  const hasMore = chatRows.length > numLimit;
  const actualData = hasMore ? chatData.slice(0, numLimit) : chatData;
  const nextCursor = hasMore ? actualData[actualData.length - 1].id : null;

  return { actualData, nextCursor };
};

export const getChatById = async (
  userId: number,
  chatId: number
): Promise<ChatWithDetails> => {
  const [existingChat] = await db
    .select({
      id: chats.id,
      from: chats.from,
      to: chats.to,
      fromUserId: fromUser.id,
      fromUserName: fromUser.name,
      toUserId: toUser.id,
      toUserName: toUser.name,
    })
    .from(chats)
    .leftJoin(fromUser, eq(chats.from, fromUser.id))
    .leftJoin(toUser, eq(chats.to, toUser.id))
    .where(eq(chats.id, chatId))
    .limit(1);

  if (!existingChat) throw getErrorCode(ErrorName.CHATNOTFOUND);

  if (existingChat.from !== userId && existingChat.to !== userId) {
    throw getErrorCode(ErrorName.NOTAPARTICIPANT);
  }

  return {
    id: existingChat.id,
    from: {
      id: existingChat.fromUserId!,
      name: existingChat.fromUserName ?? "Unknown",
    },
    to: {
      id: existingChat.toUserId!,
      name: existingChat.toUserName ?? "Unknown",
    },
  };
};
