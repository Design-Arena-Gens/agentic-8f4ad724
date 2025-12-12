"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AuthForms from "@/components/account/AuthForms";
import ProfileForm from "@/components/account/ProfileForm";
import FavoritesList from "@/components/account/FavoritesList";
import ListingsManager from "@/components/account/ListingsManager";
import NotificationsPanel from "@/components/account/NotificationsPanel";
import AdminApprovalPanel from "@/components/account/AdminApprovalPanel";
import ChatInbox from "@/components/account/ChatInbox";
import Button from "@/components/ui/Button";
import { useCarsStore } from "@/store/useCarsStore";
import { CarFront, Heart, MessageCircle, Settings, Shield, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "overview", label: "Overview", icon: User },
  { id: "favorites", label: "Favorites", icon: Heart },
  { id: "listings", label: "My listings", icon: CarFront },
  { id: "chat", label: "Messages", icon: MessageCircle },
  { id: "notifications", label: "Notifications", icon: Settings },
  { id: "admin", label: "Admin", icon: Shield }
] as const;

export default function AccountPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-surface">
          <Header />
          <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-card">
              <p className="text-sm font-semibold text-primary">
                Loading your account dashboard...
              </p>
            </div>
          </main>
          <Footer />
        </div>
      }
    >
      <AccountContent />
    </Suspense>
  );
}

function AccountContent() {
  const initialize = useCarsStore((state) => state.initialize);
  const currentUser = useCarsStore((state) => state.currentUser);
  const logout = useCarsStore((state) => state.logout);
  const searchParams = useSearchParams();
  const defaultTab = searchParams?.get("tab") ?? "overview";
  const [activeTab, setActiveTab] = useState(defaultTab);

  useEffect(() => {
    initialize();
  }, [initialize]);

  useEffect(() => {
    const tab = searchParams?.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const visibleTabs = useMemo(() => {
    if (!currentUser || currentUser.role !== "admin") {
      return tabs.filter((tab) => tab.id !== "admin");
    }
    return tabs;
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-4">
            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-2xl font-bold text-primary">
                  {currentUser ? currentUser.name.slice(0, 2).toUpperCase() : "VA"}
                </div>
                <div>
                  <p className="text-sm text-slate-500">Account</p>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {currentUser ? currentUser.name : "Guest"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {currentUser
                      ? `${currentUser.email} · ${currentUser.city}`
                      : "Sign in to unlock personalized features"}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-col gap-3">
                <Link href="/post-car">
                  <Button fullWidth>Post a new car</Button>
                </Link>
                {currentUser && (
                  <Button variant="secondary" fullWidth onClick={() => logout()}>
                    Sign out
                  </Button>
                )}
              </div>
            </section>

            <nav className="space-y-2">
              {visibleTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-semibold transition",
                      activeTab === tab.id
                        ? "border-primary bg-primary/10 text-primary"
                        : "bg-white text-slate-600 shadow-card hover:border-primary/30"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {!currentUser && <AuthForms />}
          </aside>

          <section className="space-y-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <ProfileForm />
                <FavoritesList />
                <ListingsManager />
              </div>
            )}

            {activeTab === "favorites" && <FavoritesList />}
            {activeTab === "listings" && <ListingsManager />}
            {activeTab === "chat" && <ChatInbox />}
            {activeTab === "notifications" && <NotificationsPanel />}
            {activeTab === "admin" && <AdminApprovalPanel />}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
