"use client";

import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SocketProvider from "@/components/providers/SocketProvider";
import { Toaster } from "@/components/ui/Toaster";

const queryClient = new QueryClient();

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <SocketProvider>
        {children}
        <Toaster />
      </SocketProvider>
    </QueryClientProvider>
  );
}
