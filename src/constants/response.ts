import { ErrorDetails } from "../types/interface";

export enum ErrorName {
  UNAUTHORIZED = "UNAUTHORIZED",
  BOOKNOTFOUND = "BOOKNOTFOUND",
  USERNOTFOUND = "USERNOTFOUND",
  CHATNOTFOUND = "CHATNOTFOUND",
  USERINACTIVE = "USERINACTIVE",
  ROLEINACTIVE = "ROLEINACTIVE",
  FORBIDDEN = "FORBIDDEN",
  USERALREADYEXISTS = "USERALREADYEXISTS",
  INVALIDCREDENTIALS = "INVALIDCREDENTIALS",
  CANTDELETEYOURSELF = "CANTDELETEYOURSELF",
  BOOKALREADYDELETED = "BOOKALREADYDELETED",
  BOOKALREADYEXISTS = "BOOKALREADYEXISTS",
  BORROWRECORDNOTFOUND = "BORROWRECORDNOTFOUND",
  BOOKREQUESTNOTFOUND = "BOOKREQUESTNOTFOUND",
  INVALIDSTATUS = "INVALIDSTATUS",
  CANTCREATECHAT = "CANTCREATECHAT",
  CHATNOTALLOWED = "CHATNOTALLOWED",
  CHATALREADYEXISTS = "CHATALREADYEXISTS",
  NOTAPARTICIPANT = "NOTAPARTICIPANT",
  MESSAGENOTFOUND = "MESSAGENOTFOUND",
  CANTEDITMESSAGE = "CANTEDITMESSAGE",
}

export const errorType: Record<ErrorName, ErrorDetails> = {
  [ErrorName.UNAUTHORIZED]: {
    message: "Authentication is needed to access this resource",
    statusCode: 401,
  },
  [ErrorName.USERALREADYEXISTS]: {
    message: "User with this email already exists",
    statusCode: 400,
  },
  [ErrorName.CHATALREADYEXISTS]: {
    message: "Chat already exists",
    statusCode: 400,
  },
  [ErrorName.BOOKNOTFOUND]: {
    message: "Book not found",
    statusCode: 404,
  },
  [ErrorName.MESSAGENOTFOUND]: {
    message: "Message not found",
    statusCode: 404,
  },
  [ErrorName.CHATNOTFOUND]: {
    message: "Chat not found",
    statusCode: 404,
  },
  [ErrorName.INVALIDCREDENTIALS]: {
    message: "Invalid Credentials",
    statusCode: 400,
  },
  [ErrorName.USERNOTFOUND]: {
    message: "User not found",
    statusCode: 404,
  },
  [ErrorName.ROLEINACTIVE]: {
    message: "Forbidden: Role is inactive",
    statusCode: 403,
  },
  [ErrorName.USERINACTIVE]: {
    message: "Forbidden: User is inactive",
    statusCode: 403,
  },
  [ErrorName.CANTDELETEYOURSELF]: {
    message: "You cannot delete yourself",
    statusCode: 403,
  },
  [ErrorName.CANTEDITMESSAGE]: {
    message: "Unauthorized: cannot edit someone else's message",
    statusCode: 403,
  },
  [ErrorName.NOTAPARTICIPANT]: {
    message: "You are not a participant of this chat",
    statusCode: 403,
  },
  [ErrorName.CANTCREATECHAT]: {
    message: "You cannot create chat with yourself",
    statusCode: 403,
  },
  [ErrorName.CHATNOTALLOWED]: {
    message: "Chat not allowed",
    statusCode: 403,
  },
  [ErrorName.FORBIDDEN]: {
    message: "Forbidden: Insufficient role",
    statusCode: 403,
  },
  [ErrorName.BOOKALREADYDELETED]: {
    message: "Book already deleted",
    statusCode: 400,
  },
  [ErrorName.BOOKALREADYEXISTS]: {
    message: "Book already exists",
    statusCode: 400,
  },
  [ErrorName.BORROWRECORDNOTFOUND]: {
    message: "Borrow record not found",
    statusCode: 404,
  },
  [ErrorName.BOOKREQUESTNOTFOUND]: {
    message: "Book Request record not found",
    statusCode: 404,
  },
  [ErrorName.INVALIDSTATUS]: {
    message: "Invalid status",
    statusCode: 400,
  },
};

export const successName = {
  //Auth
  REGISTER: "User registered successfully",
  LOGIN: "Logged in successfully",

  //USER
  UPDATEUSER: "User updated successfully",
  FETCHEDUSER: "User fetched successfully",
  FETCHEDUSERS: "Users fetched successfully",
  ACCOUNTDELETED: "Account deleted successfully",

  //BOOK
  FETCHEDBOOK: "Book fetched successfully",
  FETCHEDBOOKS: "Books fetched successfully",
  UPDATEBOOK: "Book updated successfully",
  BOOKCREATED: "Book created successfully",
  BOOKDELETED: "Book deleted successfully",

  //BORROW

  BORROWEDBOOK: "Book borrowed successfully",
  FETCHEDBORROWRECORD: "Borrow record fetched successfully",
  FETCHEDBORROWRECORDS: "Borrow records fetched successfully",
  RETURNEDBOOK: "Book returned successfully",
  LATERETURN: "Book returned late. Fine applied",

  //Book Request
  BOOKREQUESTRECORDED:
    "This book is currently unavailable. Your request has been recorded",
  FETCHEDBOOKREQUEST: "Book request record fetched successfully",
  FETCHEDBOOKREQUESTS: "Book requests record fetched successfully",
  UPDATEBOOKREQUEST: "Book request updated successfully",

  //Chat
  CHATCREATED: "Chat created successfully",
  FETCHEDCHATS: "Chats fetched successfully",
  FETCHEDCHAT: "Chat fetched successfully",

  //Message
  FETCHEDMESSAGES: "Messages fetched successfully",
  FETCHEDMESSAGE: "Message fetched successfully",
  MESSAGEUPDATE: "Message updated successfully",
  MESSAGESENT: "Message sent successfully",
};
