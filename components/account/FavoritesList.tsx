"use client";

import Link from "next/link";
import { useCarsStore } from "@/store/useCarsStore";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Gauge, MapPin, Trash } from "lucide-react";

export default function FavoritesList() {
  const currentUser = useCarsStore((state) => state.currentUser);
  const cars = useCarsStore((state) => state.cars);
  const toggleFavorite = useCarsStore((state) => state.toggleFavorite);

  if (!currentUser || currentUser.favorites.length === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-primary/40 bg-primary/5 p-6 text-center">
        <h3 className="text-lg font-semibold text-primary">
          No favorites yet
        </h3>
        <p className="mt-2 text-sm text-primary/70">
          Save cars you love to track price changes and seller updates.
        </p>
        <Link href="/search">
          <Button variant="secondary" className="mt-4">
            Explore cars
          </Button>
        </Link>
      </section>
    );
  }

  const favorites = cars.filter((car) =>
    currentUser.favorites.includes(car.id)
  );

  return (
    <section className="space-y-4">
      {favorites.map((car) => (
        <article
          key={car.id}
          className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-card md:grid-cols-[200px_1fr]"
        >
          <img
            src={car.images[0]}
            alt={`${car.make} ${car.model}`}
            className="h-40 w-full rounded-2xl object-cover"
          />
          <div className="flex flex-col justify-between gap-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-semibold text-slate-900">
                  {car.year} {car.make} {car.model}
                </h4>
                <p className="text-sm text-slate-500">{car.city}</p>
              </div>
              <Badge variant="info">${car.price.toLocaleString()}</Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <Gauge className="h-4 w-4 text-primary" />
                {car.mileage.toLocaleString()} mi
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {car.city}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <Link
                href={`/cars/${car.id}`}
                className="text-sm font-semibold text-primary"
              >
                View details
              </Link>
              <Button
                variant="ghost"
                className="text-sm text-red-500"
                onClick={() => toggleFavorite(car.id)}
              >
                <Trash className="mr-2 h-4 w-4" />
                Remove
              </Button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
