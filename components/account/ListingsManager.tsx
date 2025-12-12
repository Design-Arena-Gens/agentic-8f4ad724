"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCarsStore } from "@/store/useCarsStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

const statusVariant: Record<string, "info" | "success" | "warning" | "default"> =
  {
    available: "success",
    pending: "warning",
    sold: "default"
  };

export default function ListingsManager() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const cars = useCarsStore((state) => state.cars);

  const listings = useMemo(() => {
    if (!currentUser) return [];
    return cars.filter((car) => car.sellerId === currentUser.id);
  }, [cars, currentUser]);

  if (!currentUser) {
    return null;
  }

  if (listings.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
        <h3 className="text-lg font-semibold text-primary">
          No listings yet
        </h3>
        <p className="mt-2 text-sm text-primary/70">
          Showcase your vehicle to thousands of verified buyers.
        </p>
        <Link href="/post-car">
          <Button className="mt-4">Create a listing</Button>
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {listings.map((car) => (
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
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-semibold text-slate-900">
                  {car.year} {car.make} {car.model}
                </h4>
                <p className="text-sm text-slate-500">
                  Listing ID: {car.id.slice(0, 6).toUpperCase()}
                </p>
              </div>
              <Badge variant={statusVariant[car.status] || "default"}>
                {car.status.toUpperCase()}
              </Badge>
            </div>
            <p className="text-sm text-slate-600">{car.description}</p>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                ${car.price.toLocaleString()}
              </span>
              <Link
                href={`/cars/${car.id}`}
                className="text-sm font-semibold text-primary"
              >
                View listing
              </Link>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
