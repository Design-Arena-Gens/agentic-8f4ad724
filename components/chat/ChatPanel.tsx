"use client";

import { FormEvent, useEffect, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Textarea from "@/components/ui/Textarea";
import { useCarsStore } from "@/store/useCarsStore";
import { useSocket } from "@/components/providers/SocketProvider";
import { Car, Message } from "@/lib/types";

type Props = {
  car: Car;
};

export default function ChatPanel({ car }: Props) {
  const { socket, sendMessage } = useSocket();
  const currentUser = useCarsStore((state) => state.currentUser);
  const addNotification = useCarsStore((state) => state.addNotification);
  const chatMessages = useCarsStore(
    (state) => state.chatMessages[car.id] || []
  );
  const sendLocalMessage = useCarsStore((state) => state.sendLocalMessage);
  const setActiveRoom = useCarsStore((state) => state.setActiveRoom);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!socket) return;
    socket.emit("joinRoom", car.id);
    setActiveRoom(car.id);

    const fetchMessages = async () => {
      try {
        const response = await fetch(`/api/messages/${car.id}`);
        if (!response.ok) return;
        const history = (await response.json()) as Message[];
        history.forEach((entry) => {
          sendLocalMessage(entry);
        });
      } catch (error) {
        console.error("Failed to fetch chat history", error);
      }
    };

    fetchMessages();

    return () => {
      setActiveRoom(null);
      socket.emit("leaveRoom", car.id);
    };
  }, [car.id, setActiveRoom, sendLocalMessage, socket]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!message.trim()) return;
    if (!currentUser) {
      addNotification(
        "Sign in required",
        "Please sign in to start a conversation with the seller."
      );
      return;
    }

    const newMessage: Message = {
      id: `${Date.now()}`,
      roomId: car.id,
      senderId: currentUser.id,
      senderName: currentUser.name,
      content: message.trim(),
      timestamp: new Date().toISOString()
    };

    sendLocalMessage(newMessage);
    sendMessage({
      roomId: car.id,
      message: {
        roomId: car.id,
        senderId: currentUser.id,
        senderName: currentUser.name,
        content: message.trim()
      }
    });

    setMessage("");
  };

  return (
    <section
      id="chat-panel"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card"
    >
      <header className="flex items-center gap-3 border-b border-slate-200 pb-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MessageCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Chat with {car.sellerName}
          </h3>
          <p className="text-sm text-slate-600">
            Real-time messaging via Velocity Auto Market.
          </p>
        </div>
      </header>

      <div className="mt-4 max-h-72 overflow-y-auto rounded-2xl bg-slate-50 p-4">
        {chatMessages.length === 0 && (
          <p className="text-center text-sm text-slate-500">
            Start the conversation. Sellers typically respond within a few
            minutes during business hours.
          </p>
        )}
        <div className="flex flex-col gap-3">
          {chatMessages.map((entry) => {
            const mine = entry.senderId === currentUser?.id;
            return (
              <div
                key={entry.id}
                className={`flex ${mine ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${
                    mine
                      ? "bg-primary text-white"
                      : "bg-white text-slate-800 shadow"
                  }`}
                >
                  <p className="font-semibold">
                    {mine ? "You" : entry.senderName}
                  </p>
                  <p>{entry.content}</p>
                  <p className="mt-1 text-xs opacity-70">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <form className="mt-4 flex flex-col gap-3" onSubmit={handleSubmit}>
        <Textarea
          placeholder="Ask about availability, history, or schedule a test drive..."
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
        <Button type="submit" className="gap-2 self-end">
          Send message
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </section>
  );
}
