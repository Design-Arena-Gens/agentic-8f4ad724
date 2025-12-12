"use client";

import { useCarsStore } from "@/store/useCarsStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { ShieldCheck } from "lucide-react";

export default function AdminApprovalPanel() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const cars = useCarsStore((state) => state.cars);
  const updateListingStatus = useCarsStore(
    (state) => state.updateListingStatus
  );

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center text-sm text-primary">
        Admin access required to moderate listings.
      </div>
    );
  }

  const pendingCars = cars.filter((car) => car.status === "pending");

  if (pendingCars.length === 0) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-card">
        <ShieldCheck className="mx-auto h-10 w-10 text-primary" />
        <h3 className="mt-3 text-lg font-semibold text-slate-900">
          All listings reviewed
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Great job keeping the marketplace trustworthy.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {pendingCars.map((car) => (
        <article
          key={car.id}
          className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-card md:grid-cols-[220px_1fr]"
        >
          <img
            src={car.images[0]}
            alt={`${car.make} ${car.model}`}
            className="h-44 w-full rounded-2xl object-cover"
          />
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-start justify-between">
              <div>
                <h4 className="text-lg font-semibold text-slate-900">
                  {car.year} {car.make} {car.model}
                </h4>
                <p className="text-sm text-slate-500">{car.city}</p>
                <Badge variant="default" className="mt-2">
                  Seller: {car.sellerName}
                </Badge>
              </div>
              <Badge variant="warning">Pending approval</Badge>
            </div>
            <p className="text-sm text-slate-600 line-clamp-3">
              {car.description}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                className="flex-1"
                onClick={() => updateListingStatus(car.id, "available")}
              >
                Approve listing
              </Button>
              <Button
                className="flex-1"
                variant="secondary"
                onClick={() => updateListingStatus(car.id, "sold")}
              >
                Reject listing
              </Button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
