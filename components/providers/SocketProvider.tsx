"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { io, Socket } from "socket.io-client";
import { useCarsStore } from "@/store/useCarsStore";
import { MessagePayload } from "@/lib/types";

type SocketContextValue = {
  socket: Socket | null;
  sendMessage: (payload: MessagePayload) => void;
};

const SocketContext = createContext<SocketContextValue>({
  socket: null,
  sendMessage: () => undefined
});

export default function SocketProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const addIncomingMessage = useCarsStore((state) => state.addIncomingMessage);

  useEffect(() => {
    const newSocket = io(
      typeof window !== "undefined" ? window.location.origin : "",
      {
        path: "/api/socket",
        transports: ["websocket"]
      }
    );

    newSocket.on("connect", () => {
      setSocket(newSocket);
    });

    newSocket.on("message", (message) => {
      addIncomingMessage(message);
    });

    newSocket.on("disconnect", () => {
      setSocket(null);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [addIncomingMessage]);

  const value = useMemo(
    () => ({
      socket,
      sendMessage: (payload: MessagePayload) => {
        if (!socket) return;
        socket.emit("message", payload);
      }
    }),
    [socket]
  );

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
