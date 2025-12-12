"use client";

import Link from "next/link";
import { BatteryCharging, Car, Gauge, Gem, Route, Sparkles } from "lucide-react";
import { useCarsStore } from "@/store/useCarsStore";

const iconMap = {
  SUV: Car,
  Sedan: Route,
  Luxury: Gem,
  Sports: Gauge,
  Electric: BatteryCharging
};

export default function CategoriesGrid() {
  const categories = useCarsStore((state) => state.categories);
  const cars = useCarsStore((state) => state.cars);

  const counts = categories.reduce<Record<string, number>>((acc, category) => {
    acc[category.name] = cars.filter((car) => car.bodyType === category.name)
      .length;
    return acc;
  }, {});

  return (
    <section id="categories" className="mt-16">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">
            Browse by lifestyle
          </h2>
          <p className="text-sm text-slate-600">
            Discover cars tailored to your preferences and daily drive.
          </p>
        </div>
        <Link
          href="/categories"
          className="hidden text-sm font-semibold text-primary md:inline-flex"
        >
          Explore all categories
        </Link>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-5">
        {categories.map((category) => {
          const Icon = iconMap[category.name];
          return (
            <Link
              key={category.name}
              href={`/#browse?category=${category.name}`}
              className="group flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-base font-semibold text-slate-900">
                  {category.name}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {category.description}
                </p>
              </div>
              <p className="text-sm font-semibold text-primary">
                {counts[category.name] ?? 0} listings
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
