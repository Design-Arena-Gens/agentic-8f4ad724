"use client";

import { useCarsStore } from "@/store/useCarsStore";
import Badge from "@/components/ui/Badge";
import { Bell } from "lucide-react";

export default function NotificationsPanel() {
  const notifications = useCarsStore((state) => state.notifications);

  if (notifications.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
        <h3 className="text-lg font-semibold text-primary">
          You&apos;re all caught up
        </h3>
        <p className="mt-2 text-sm text-primary/70">
          Notifications will appear here for listing approvals, chat activity,
          and price alerts.
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {notifications
        .slice()
        .reverse()
        .map((notification) => (
          <li
            key={notification.id}
            className="flex items-start gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-card"
          >
            <div className="mt-1 rounded-2xl bg-primary/10 p-2 text-primary">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <Badge variant="info">{notification.title}</Badge>
              <p className="mt-2 text-sm text-slate-600">
                {notification.message}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {new Date(notification.createdAt).toLocaleString()}
              </p>
            </div>
          </li>
        ))}
    </ul>
  );
}
