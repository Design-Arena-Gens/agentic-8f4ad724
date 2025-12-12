"use client";

import Button from "@/components/ui/Button";
import { Car } from "@/lib/types";
import { Phone, ShieldCheck, UserCircle } from "lucide-react";

type Props = {
  car: Car;
  onStartChat: () => void;
};

export default function SellerCard({ car, onStartChat }: Props) {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <div className="flex items-center gap-3">
        <UserCircle className="h-10 w-10 text-primary" />
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-500">
            Seller
          </p>
          <p className="text-base font-semibold text-slate-900">
            {car.sellerName}
          </p>
          <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
            <ShieldCheck className="h-4 w-4" />
            Verified seller
          </div>
        </div>
      </div>
      <div className="mt-5 space-y-2 text-sm text-slate-600">
        <p>
          <span className="font-semibold text-slate-700">Email:</span>{" "}
          {car.sellerEmail}
        </p>
        <p>
          <span className="font-semibold text-slate-700">Phone:</span>{" "}
          {car.sellerPhone}
        </p>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <Button className="gap-2" onClick={onStartChat}>
          Chat with seller
        </Button>
        <Button
          variant="secondary"
          className="gap-2"
          onClick={() => (window.location.href = `tel:${car.sellerPhone}`)}
        >
          <Phone className="h-4 w-4" />
          Call seller
        </Button>
      </div>
    </aside>
  );
}
