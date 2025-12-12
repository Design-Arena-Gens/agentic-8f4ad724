import type { NextApiRequest } from "next";
import type { NextApiResponse } from "next";
import { Server as IOServer } from "socket.io";
import type { Server as HTTPServer } from "http";
import type { Socket as NetSocket } from "net";
import type { Message, MessagePayload } from "@/lib/types";

interface SocketServer extends HTTPServer {
  io?: IOServer;
}

interface SocketWithIO extends NetSocket {
  server: SocketServer;
}

interface NextApiResponseWithSocket extends NextApiResponse {
  socket: SocketWithIO;
}

const globalAny = global as typeof global & {
  __messagesStore?: Record<string, Message[]>;
};

function generateId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `msg-${Math.random().toString(36).slice(2, 12)}`;
}

export default function handler(
  _req: NextApiRequest,
  res: NextApiResponseWithSocket
) {
  if (!globalAny.__messagesStore) {
    globalAny.__messagesStore = {};
  }

  if (!res.socket.server.io) {
    const io = new IOServer(res.socket.server, {
      path: "/api/socket",
      addTrailingSlash: false,
      cors: {
        origin: "*"
      }
    });

    io.on("connection", (socket) => {
      socket.on("joinRoom", (roomId: string) => {
        socket.join(roomId);
      });

      socket.on("leaveRoom", (roomId: string) => {
        socket.leave(roomId);
      });

      socket.on("message", (payload: MessagePayload) => {
        const message: Message = {
          id: generateId(),
          roomId: payload.roomId,
          senderId: payload.message.senderId,
          senderName: payload.message.senderName,
          content: payload.message.content,
          timestamp: new Date().toISOString()
        };

        if (!globalAny.__messagesStore) {
          globalAny.__messagesStore = {};
        }

        const existing = globalAny.__messagesStore[payload.roomId] || [];
        globalAny.__messagesStore[payload.roomId] = [...existing, message];

        io.to(payload.roomId).emit("message", message);
      });
    });

    res.socket.server.io = io;
  }

  res.end();
}
