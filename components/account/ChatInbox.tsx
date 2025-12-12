"use client";

import Link from "next/link";
import { useMemo } from "react";
import { MessageSquare, Timer } from "lucide-react";
import { useCarsStore } from "@/store/useCarsStore";
import Badge from "@/components/ui/Badge";

export default function ChatInbox() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const chatMessages = useCarsStore((state) => state.chatMessages);
  const cars = useCarsStore((state) => state.cars);

  const rooms = useMemo(() => {
    return Object.keys(chatMessages)
      .map((roomId) => {
        const messages = chatMessages[roomId];
        if (!messages || messages.length === 0) return null;
        const car = cars.find((candidate) => candidate.id === roomId);
        const lastMessage = messages[messages.length - 1];
        return {
          roomId,
          car,
          lastMessage
        };
      })
      .filter(Boolean) as {
      roomId: string;
      car?: (typeof cars)[number];
      lastMessage: (typeof chatMessages)[string][number];
    }[];
  }, [cars, chatMessages]);

  if (!currentUser) {
    return (
      <div className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
        <h3 className="text-lg font-semibold text-primary">
          Log in to view your conversations
        </h3>
        <p className="mt-2 text-sm text-primary/70">
          Chats with buyers and sellers will appear here.
        </p>
      </div>
    );
  }

  if (rooms.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
        <h3 className="text-lg font-semibold text-primary">
          No conversations yet
        </h3>
        <p className="mt-2 text-sm text-primary/70">
          Reach out to sellers from the car detail page to start chatting.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {rooms.map(({ roomId, car, lastMessage }) => (
        <article
          key={roomId}
          className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white p-4 shadow-card"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">
                {car
                  ? `${car.year} ${car.make} ${car.model}`
                  : "Marketplace conversation"}
              </h4>
              <p className="text-sm text-slate-600">
                {lastMessage.senderName}: {lastMessage.content}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge variant="default" className="flex items-center gap-1">
              <Timer className="h-3 w-3" />
              {new Date(lastMessage.timestamp).toLocaleTimeString()}
            </Badge>
            {car && (
              <Link
                href={`/cars/${car.id}`}
                className="text-sm font-semibold text-primary"
              >
                View chat
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
