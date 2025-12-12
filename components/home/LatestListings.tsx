"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, CircleDot, Fuel, Gauge, MapPin, Settings } from "lucide-react";
import { useCarsStore } from "@/store/useCarsStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Newest arrivals", value: "newest" as const },
  { label: "Price (low → high)", value: "price-asc" as const },
  { label: "Price (high → low)", value: "price-desc" as const }
];

export default function LatestListings() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["value"]>(
    "newest"
  );
  const setFilters = useCarsStore((state) => state.setFilters);
  const filters = useCarsStore((state) => state.filters);
  const cars = useCarsStore((state) =>
    state
      .getFilteredCars()
      .slice(0, 6)
  );

  const listings = useMemo(() => cars, [cars]);

  return (
    <section id="latest" className="mt-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Latest listings from trusted sellers
          </h2>
          <p className="text-sm text-slate-600">
            Stay ahead with fresh arrivals vetted by our marketplace team.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveTab(tab.value);
                setFilters({ sort: tab.value });
              }}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition",
                filters.sort === tab.value
                  ? "bg-primary text-white"
                  : "bg-white text-slate-600 shadow-sm"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {listings.map((car) => (
          <article
            key={car.id}
            className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition hover:-translate-y-1"
          >
            <div className="relative">
              <img
                src={car.images[0]}
                alt={`${car.make} ${car.model}`}
                className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute right-4 top-4 flex gap-2">
                <Badge variant="info">{car.bodyType}</Badge>
                <Badge variant="default">{car.gearbox}</Badge>
              </div>
            </div>
            <div className="flex grow flex-col gap-5 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {car.year} {car.make} {car.model}
                  </h3>
                  <p className="text-sm text-slate-500">{car.city}</p>
                </div>
                <div className="rounded-2xl bg-primary/10 px-4 py-2 text-right">
                  <p className="text-sm text-slate-500">Asking price</p>
                  <p className="text-lg font-bold text-primary">
                    ${car.price.toLocaleString()}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-slate-500">
                    Mileage
                  </span>
                  <span className="flex items-center gap-2 font-semibold">
                    <Gauge className="h-4 w-4 text-primary" />
                    {car.mileage.toLocaleString()} mi
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-slate-500">
                    Fuel
                  </span>
                  <span className="flex items-center gap-2 font-semibold">
                    <Fuel className="h-4 w-4 text-primary" />
                    {car.fuel}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs uppercase tracking-wide text-slate-500">
                    Condition
                  </span>
                  <span className="flex items-center gap-2 font-semibold">
                    <CircleDot className="h-4 w-4 text-primary" />
                    {car.condition}
                  </span>
                </div>
              </div>
              <p className="line-clamp-2 text-sm text-slate-600">
                {car.description}
              </p>
              <div className="flex items-center justify-between">
                <Link
                  href={`/cars/${car.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  View details
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Button variant="secondary" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Compare
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
