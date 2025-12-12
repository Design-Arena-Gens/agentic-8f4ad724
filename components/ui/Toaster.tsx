"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useCarsStore } from "@/store/useCarsStore";

export function Toaster() {
  const notifications = useCarsStore((state) => state.notifications);
  const removeNotification = useCarsStore((state) => state.removeNotification);
  const [visibleIds, setVisibleIds] = useState<string[]>([]);

  useEffect(() => {
    const timeouts: Record<string, NodeJS.Timeout> = {};

    notifications.forEach((notification) => {
      if (!visibleIds.includes(notification.id)) {
        setVisibleIds((prev) => [...prev, notification.id]);
        timeouts[notification.id] = setTimeout(() => {
          setVisibleIds((prev) =>
            prev.filter((current) => current !== notification.id)
          );
          removeNotification(notification.id);
        }, 4000);
      }
    });

    return () => {
      Object.values(timeouts).forEach((timeoutId) => clearTimeout(timeoutId));
    };
  }, [notifications, removeNotification, visibleIds]);

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex w-80 flex-col gap-3">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={cn(
            "rounded-xl bg-white p-4 shadow-card transition-transform",
            visibleIds.includes(notification.id)
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          <p className="text-sm font-medium text-primary">
            {notification.title}
          </p>
          <p className="text-sm text-slate-600">{notification.message}</p>
        </div>
      ))}
    </div>
  );
}
