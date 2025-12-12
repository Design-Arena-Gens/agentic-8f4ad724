"use client";

import { Car } from "@/lib/types";
import { CarFront, Fuel, Gauge, MapPin, Palette, Settings, Timer, Zap } from "lucide-react";

type Props = {
  car: Car;
};

const specs = [
  {
    label: "Mileage",
    icon: Gauge,
    format: (car: Car) => `${car.mileage.toLocaleString()} mi`
  },
  {
    label: "Fuel",
    icon: Fuel,
    format: (car: Car) => car.fuel
  },
  {
    label: "Gearbox",
    icon: Settings,
    format: (car: Car) => car.gearbox
  },
  {
    label: "Engine",
    icon: Zap,
    format: (car: Car) => car.engine
  },
  {
    label: "Color",
    icon: Palette,
    format: (car: Car) => car.color
  },
  {
    label: "Body type",
    icon: CarFront,
    format: (car: Car) => car.bodyType
  },
  {
    label: "Condition",
    icon: Timer,
    format: (car: Car) => car.condition
  },
  {
    label: "Location",
    icon: MapPin,
    format: (car: Car) => car.city
  }
];

export default function CarSpecs({ car }: Props) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-900">Vehicle highlights</h3>
      <dl className="mt-5 grid gap-4 md:grid-cols-2">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3"
          >
            <spec.icon className="h-5 w-5 text-primary" />
            <div>
              <dt className="text-xs uppercase tracking-wide text-slate-500">
                {spec.label}
              </dt>
              <dd className="text-sm font-semibold text-slate-800">
                {spec.format(car)}
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
