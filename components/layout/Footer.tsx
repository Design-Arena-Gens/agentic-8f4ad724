"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 lg:px-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <span className="text-lg font-bold">VA</span>
            </div>
            <div>
              <p className="text-base font-bold text-slate-900">
                Velocity Auto Market
              </p>
              <p className="text-xs text-slate-500">Drive the future today</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Explore, compare, and connect with trusted sellers offering curated
            vehicles across the nation. A marketplace built for modern car
            buyers.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Marketplace
          </h4>
          <nav className="mt-4 flex flex-col gap-2 text-sm text-slate-600">
            <Link href="/#browse" className="hover:text-primary">
              Search inventory
            </Link>
            <Link href="/categories" className="hover:text-primary">
              Browse categories
            </Link>
            <Link href="/post-car" className="hover:text-primary">
              Sell your car
            </Link>
            <Link href="/account" className="hover:text-primary">
              Account dashboard
            </Link>
          </nav>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Resources
          </h4>
          <nav className="mt-4 flex flex-col gap-2 text-sm text-slate-600">
            <Link href="/#latest" className="hover:text-primary">
              Latest arrivals
            </Link>
            <Link href="/account?tab=chat" className="hover:text-primary">
              Buyer & seller chat
            </Link>
            <Link href="/account?tab=listings" className="hover:text-primary">
              Manage listings
            </Link>
            <Link href="/account?tab=notifications" className="hover:text-primary">
              Notifications
            </Link>
          </nav>
        </div>

        <div className="space-y-3 text-sm text-slate-600">
          <h4 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Contact
          </h4>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-primary" />
            <span>+1 (800) 555-2040</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-primary" />
            <span>support@velocityauto.com</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-1 h-4 w-4 text-primary" />
            <span>535 Mission Street, San Francisco, CA 94105</span>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-200 bg-slate-50 py-4">
        <p className="text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Velocity Auto Market. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
