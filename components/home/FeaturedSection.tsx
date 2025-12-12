"use client";

import Link from "next/link";
import { ArrowRight, Gauge, MapPin, Star } from "lucide-react";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { useCarsStore } from "@/store/useCarsStore";
import { cn } from "@/lib/utils";

export default function FeaturedSection() {
  const featuredCars = useCarsStore((state) =>
    state.cars.filter((car) => car.status === "available").slice(0, 3)
  );
  const isFavorite = useCarsStore((state) => state.isFavorite);
  const toggleFavorite = useCarsStore((state) => state.toggleFavorite);

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Featured inventory
          </h2>
          <p className="text-sm text-slate-600">
            Curated picks from trusted sellers, fully inspected and verified.
          </p>
        </div>
        <Link href="/#browse" className="hidden items-center gap-2 text-sm font-semibold text-primary md:flex">
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {featuredCars.map((car) => (
          <article key={car.id} className="group rounded-3xl bg-white p-4 shadow-card transition hover:-translate-y-1">
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={car.images[0]}
                alt={`${car.make} ${car.model}`}
                className="h-56 w-full rounded-2xl object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute left-4 top-4 flex gap-2">
                <Badge variant="info">Certified</Badge>
                <Badge variant="success">{car.condition}</Badge>
              </div>
              <button
                onClick={() => toggleFavorite(car.id)}
                className={cn(
                  "absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-md transition hover:text-primary",
                  isFavorite(car.id) && "text-amber-500"
                )}
              >
                <Star className={cn("h-5 w-5", isFavorite(car.id) && "fill-current")} />
              </button>
            </div>
            <div className="mt-5 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">
                    {car.year} {car.make} {car.model}
                  </p>
                  <p className="text-sm text-slate-500">#{car.id.slice(0, 6)}</p>
                </div>
                <p className="rounded-xl bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                  ${car.price.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Gauge className="h-4 w-4" />
                  {car.mileage.toLocaleString()} mi
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {car.city}
                </span>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <Link
                href={`/cars/${car.id}`}
                className="text-sm font-semibold text-primary hover:underline"
              >
                View details
              </Link>
              <Button size="sm" variant="secondary">
                Schedule a call
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
