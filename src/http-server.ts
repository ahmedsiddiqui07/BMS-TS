// src/http-server.ts
import { createServer, Server as HTTPServer } from "http";
import { Server, Socket } from "socket.io";
import { Application } from "express";
import { JoinRoomInput, UserInfo, UserRooms } from "./types/interface";

let io: Server;

export const createHttpServer = (app: Application): HTTPServer => {
  const server = createServer(app);

  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  const userinfo: UserInfo = {};
  const userRooms: UserRooms = {};

  io.on("connection", (socket: Socket) => {
    console.log("Socket connected:", socket.id);

    // Log all events for debugging
    socket.onAny((event, ...args) => {
      console.log(`Event: ${event}`, args);
    });

    // Handle errors
    socket.on("connect_error", (err: Error) => {
      console.error("Connect error:", err.message);
    });
    socket.on("error", (err: Error) => {
      console.error("Socket error:", err);
    });

    // Join room using chatId
    socket.on("joinRoom", ({ chatId, userId }: JoinRoomInput) => {
      const roomId = `chat_${chatId}`;
      socket.join(roomId);

      userinfo[userId] = socket.id;
      (userRooms[socket.id] ??= new Set()).add(roomId);

      console.log(`User ${userId} joined room: ${roomId}`);
      console.log("user rooms:", userRooms);
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);

      const disconnectedUser = Object.keys(userinfo).find(
        (key) => userinfo[key] === socket.id
      );

      if (disconnectedUser) {
        console.log(`Cleaning up user: ${disconnectedUser}`);
        delete userinfo[disconnectedUser];
      }

      // Leave all rooms this socket joined
      userRooms[socket.id]?.forEach((roomId) => {
        socket.leave(roomId);
        socket.to(roomId).emit("userDisconnected", {
          userId: disconnectedUser,
        });
        console.log(
          `User ${disconnectedUser} disconnected and notified others in ${roomId}`
        );
      });
      delete userRooms[socket.id];
    });
  });

  return server;
};

export const getIO = (): Server => {
  if (!io) throw new Error("Socket.io not initialized yet");
  return io;
};
