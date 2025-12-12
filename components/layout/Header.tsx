"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Plus, Search, Star, User } from "lucide-react";
import { useState } from "react";
import Button from "@/components/ui/Button";
import { useCarsStore } from "@/store/useCarsStore";
import { cn } from "@/lib/utils";

export default function Header() {
  const pathname = usePathname() ?? "/";
  const { currentUser, logout } = useCarsStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigation = [
    { label: "Home", href: "/" },
    { label: "Browse Cars", href: "/#browse" },
    { label: "Categories", href: "/#categories" },
    { label: "Latest", href: "/#latest" }
  ];

  const isDashboardRoute = pathname.startsWith("/account");

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
            <span className="text-lg font-bold">VA</span>
          </div>
          <div>
            <p className="text-base font-bold text-slate-900">
              Velocity Auto Market
            </p>
            <p className="text-xs text-slate-500">Drive the future today</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition hover:text-primary",
                pathname === item.href && "text-primary"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/search" className="group rounded-full bg-slate-100 p-3">
            <Search className="h-5 w-5 text-slate-500 group-hover:text-primary" />
          </Link>
          <Link href="/post-car">
            <Button className="gap-2" size="sm">
              <Plus className="h-4 w-4" />
              Post a Car
            </Button>
          </Link>
          {currentUser ? (
            <>
              <Link href="/account" className="group rounded-full border border-slate-200 p-3">
                <User className="h-5 w-5 text-slate-500 group-hover:text-primary" />
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-600"
                onClick={logout}
              >
                Sign out
              </Button>
            </>
          ) : (
            <Link href="/account">
              <Button variant="secondary" size="sm">
                Sign in
              </Button>
            </Link>
          )}
        </div>

        <button
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-primary/10 hover:text-primary",
                  pathname === item.href && "bg-primary/10 text-primary"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/post-car"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-lg bg-primary px-3 py-3 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Post a Car
            </Link>
            {currentUser ? (
              <>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold",
                    isDashboardRoute ? "bg-primary/10 text-primary" : "bg-slate-100"
                  )}
                >
                  <User className="h-4 w-4" />
                  Account
                </Link>
                <Link
                  href="/account?tab=favorites"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700"
                >
                  <Star className="h-4 w-4" />
                  Favorites
                </Link>
                <Link
                  href="/account?tab=chat"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  Messages
                </Link>
                <Button
                  variant="ghost"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                >
                  Sign out
                </Button>
              </>
            ) : (
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-3 text-sm font-semibold text-slate-700"
              >
                <User className="h-4 w-4" />
                Sign in / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
