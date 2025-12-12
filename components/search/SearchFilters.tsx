"use client";

import { FormEvent } from "react";
import { useCarsStore } from "@/store/useCarsStore";
import {
  BodyType,
  Condition,
  FuelType,
  Gearbox
} from "@/lib/types";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

const fuelOptions = [
  { label: "Any fuel", value: "any" },
  { label: "Gasoline", value: "Gasoline" },
  { label: "Diesel", value: "Diesel" },
  { label: "Electric", value: "Electric" },
  { label: "Hybrid", value: "Hybrid" }
];

const gearboxOptions = [
  { label: "Any gearbox", value: "any" },
  { label: "Automatic", value: "Automatic" },
  { label: "Manual", value: "Manual" }
];

const conditionOptions = [
  { label: "Any condition", value: "any" },
  { label: "New", value: "New" },
  { label: "Used", value: "Used" },
  { label: "Certified", value: "Certified" }
];

const bodyOptions = [
  { label: "Any body type", value: "any" },
  { label: "SUV", value: "SUV" },
  { label: "Sedan", value: "Sedan" },
  { label: "Luxury", value: "Luxury" },
  { label: "Sports", value: "Sports" },
  { label: "Electric", value: "Electric" }
];

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" }
];

export default function SearchFilters() {
  const { cars, filters, setFilters, resetFilters } = useCarsStore((state) => ({
    cars: state.cars,
    filters: state.filters,
    setFilters: state.setFilters,
    resetFilters: state.resetFilters
  }));

  const makes = [{ label: "Any make", value: "any" }].concat(
    Array.from(new Set(cars.map((car) => car.make))).map((make) => ({
      label: make,
      value: make
    }))
  );

  const models = [{ label: "Any model", value: "any" }].concat(
    Array.from(new Set(cars.map((car) => car.model))).map((model) => ({
      label: model,
      value: model
    }))
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <aside className="w-full rounded-3xl border border-slate-200 bg-white p-6 shadow-card md:w-80">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
        <button
          className="text-sm font-semibold text-primary"
          onClick={() => resetFilters()}
        >
          Reset
        </button>
      </div>

      <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit}>
        <Input
          label="Keyword"
          placeholder="Search make, model, or city"
          value={filters.query}
          onChange={(event) => setFilters({ query: event.currentTarget.value })}
        />

        <Select
          label="Make"
          options={makes}
          value={filters.make || "any"}
          onChange={(event) => setFilters({ make: event.currentTarget.value })}
        />

        <Select
          label="Model"
          options={models}
          value={filters.model || "any"}
          onChange={(event) => setFilters({ model: event.currentTarget.value })}
        />

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min year"
            type="number"
            value={filters.minYear?.toString() || ""}
            onChange={(event) =>
              setFilters({
                minYear: event.currentTarget.value
                  ? Number(event.currentTarget.value)
                  : undefined
              })
            }
            placeholder="e.g. 2015"
          />
          <Input
            label="Max year"
            type="number"
            value={filters.maxYear?.toString() || ""}
            onChange={(event) =>
              setFilters({
                maxYear: event.currentTarget.value
                  ? Number(event.currentTarget.value)
                  : undefined
              })
            }
            placeholder="e.g. 2024"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Min price ($)"
            type="number"
            value={filters.minPrice?.toString() || ""}
            onChange={(event) =>
              setFilters({
                minPrice: event.currentTarget.value
                  ? Number(event.currentTarget.value)
                  : undefined
              })
            }
            placeholder="15000"
          />
            <Input
            label="Max price ($)"
            type="number"
            value={filters.maxPrice?.toString() || ""}
            onChange={(event) =>
              setFilters({
                maxPrice: event.currentTarget.value
                  ? Number(event.currentTarget.value)
                  : undefined
              })
            }
            placeholder="120000"
          />
        </div>

        <Input
          label="Max mileage"
          type="number"
          value={filters.maxMileage?.toString() || ""}
          onChange={(event) =>
            setFilters({
              maxMileage: event.currentTarget.value
                ? Number(event.currentTarget.value)
                : undefined
            })
          }
          placeholder="35000"
        />

        <Select
          label="Fuel type"
          options={fuelOptions}
          value={filters.fuel || "any"}
          onChange={(event) =>
            setFilters({
              fuel: event.currentTarget.value as FuelType | "any"
            })
          }
        />

        <Select
          label="Gearbox"
          options={gearboxOptions}
          value={filters.gearbox || "any"}
          onChange={(event) =>
            setFilters({
              gearbox: event.currentTarget.value as Gearbox | "any"
            })
          }
        />

        <Select
          label="Body type"
          options={bodyOptions}
          value={filters.bodyType || "any"}
          onChange={(event) =>
            setFilters({
              bodyType: event.currentTarget.value as BodyType | "any"
            })
          }
        />

        <Select
          label="Condition"
          options={conditionOptions}
          value={filters.condition || "any"}
          onChange={(event) =>
            setFilters({
              condition: event.currentTarget.value as Condition | "any"
            })
          }
        />

        <Input
          label="Location"
          placeholder="City or state"
          value={filters.city || ""}
          onChange={(event) => setFilters({ city: event.currentTarget.value })}
        />

        <Select
          label="Sort by"
          options={sortOptions}
          value={filters.sort || "newest"}
          onChange={(event) =>
            setFilters({
              sort: event.currentTarget.value as "newest" | "price-asc" | "price-desc"
            })
          }
        />

        <Button type="submit" fullWidth className="mt-2">
          Apply filters
        </Button>
      </form>
    </aside>
  );
}
