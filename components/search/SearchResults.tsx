"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Fuel,
  Gauge,
  MapPin,
  Settings,
  Timer
} from "lucide-react";
import { useCarsStore } from "@/store/useCarsStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

export default function SearchResults() {
  const cars = useCarsStore((state) => state.getFilteredCars());

  const listingCountCopy = useMemo(() => {
    if (cars.length === 0) return "No matches found";
    if (cars.length === 1) return "1 match";
    return `${cars.length} matches`;
  }, [cars.length]);

  return (
    <section className="flex-1">
      <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Search results
          </p>
          <h2 className="text-lg font-semibold text-slate-900">
            {listingCountCopy}
          </h2>
        </div>
        <Badge variant="info" className="hidden md:inline-flex">
          Smart matching
        </Badge>
      </div>

      <div className="mt-6 grid gap-5">
        {cars.map((car) => (
          <article
            key={car.id}
            className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-card transition hover:-translate-y-1 md:grid-cols-[260px_1fr]"
          >
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={car.images[0]}
                alt={`${car.make} ${car.model}`}
                className="h-56 w-full object-cover"
              />
              <Badge
                variant="success"
                className="absolute left-4 top-4 flex items-center gap-1"
              >
                <BadgeCheck className="h-4 w-4" />
                Verified seller
              </Badge>
            </div>

            <div className="flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      {car.year} {car.make} {car.model}
                    </h3>
                    <p className="text-sm text-slate-500">
                      Listed {new Date(car.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      Asking price
                    </p>
                    <p className="text-xl font-bold text-primary">
                      ${car.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600 md:grid-cols-3">
                  <span className="flex items-center gap-2 font-medium">
                    <Gauge className="h-4 w-4 text-primary" />
                    {car.mileage.toLocaleString()} miles
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <Fuel className="h-4 w-4 text-primary" />
                    {car.fuel}
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <Settings className="h-4 w-4 text-primary" />
                    {car.gearbox}
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <MapPin className="h-4 w-4 text-primary" />
                    {car.city}
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <Timer className="h-4 w-4 text-primary" />
                    {car.condition}
                  </span>
                  <span className="flex items-center gap-2 font-medium">
                    <BadgeCheck className="h-4 w-4 text-primary" />
                    {car.bodyType}
                  </span>
                </div>
                <p className="text-sm text-slate-600">{car.description}</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/cars/${car.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  View car details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="flex gap-2">
                  <Button variant="secondary">Add to compare</Button>
                  <Button>Connect with seller</Button>
                </div>
              </div>
            </div>
          </article>
        ))}
        {cars.length === 0 && (
          <div className="rounded-3xl border border-dashed border-primary/50 bg-primary/5 px-6 py-16 text-center">
            <p className="text-lg font-semibold text-primary">
              No listings match your filters
            </p>
            <p className="mt-2 text-sm text-primary/70">
              Try adjusting your filters or explore trending categories.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
