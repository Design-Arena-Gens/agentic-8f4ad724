"use client";

import { FormEvent, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, MapPin, Search } from "lucide-react";
import { useCarsStore } from "@/store/useCarsStore";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

export default function HeroSearch() {
  const router = useRouter();
  const { cars, filters, setFilters, suggestions } = useCarsStore((state) => ({
    cars: state.cars,
    filters: state.filters,
    setFilters: state.setFilters,
    suggestions: state.suggestions
  }));

  const makeOptions = useMemo(() => {
    const unique = Array.from(new Set(cars.map((car) => car.make)));
    return [
      { label: "Any make", value: "any" },
      ...unique.map((make) => ({ label: make, value: make }))
    ];
  }, [cars]);

  const modelOptions = useMemo(() => {
    if (!filters.make || filters.make === "any") {
      return [
        { label: "Any model", value: "any" },
        ...Array.from(new Set(cars.map((car) => car.model))).map((model) => ({
          label: model,
          value: model
        }))
      ];
    }
    const filtered = cars.filter((car) => car.make === filters.make);
    const unique = Array.from(new Set(filtered.map((car) => car.model)));
    return [
      { label: "Any model", value: "any" },
      ...unique.map((model) => ({ label: model, value: model }))
    ];
  }, [cars, filters.make]);

  const years = useMemo(() => {
    const unique = Array.from(new Set(cars.map((car) => car.year))).sort(
      (a, b) => b - a
    );
    return unique;
  }, [cars]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    router.push("/#browse");
  };

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary via-primary to-blue-800 p-8 text-white shadow-card md:p-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
            <MapPin className="h-4 w-4" />
            Nationwide delivery & showroom pickup
          </div>
          <h1 className="text-3xl font-bold leading-tight md:text-4xl">
            Find your next car with confidence
          </h1>
          <p className="text-base text-white/80 md:text-lg">
            Browse curated inventory, connect with verified sellers, and close
            the deal with a seamless digital experience.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-3 rounded-2xl bg-white/95 p-4 text-slate-900 shadow-2xl md:grid-cols-6 md:p-6"
        >
          <div className="md:col-span-2">
            <Input
              label="Search"
              placeholder="Search make, model, or city"
              value={filters.query}
              onChange={(event) =>
                setFilters({ query: event.currentTarget.value })
              }
            />
            {suggestions.length > 0 && (
              <div className="mt-2 rounded-xl border border-slate-200 bg-white shadow-lg">
                <ul className="max-h-40 overflow-y-auto py-2 text-sm">
                  {suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => setFilters({ query: suggestion })}
                        className="flex w-full items-center justify-between px-4 py-2 text-left text-slate-600 hover:bg-primary/10 hover:text-primary"
                      >
                        <span>{suggestion}</span>
                        <ChevronDown className="h-4 w-4 rotate-[-90deg]" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

  <div>
            <Select
              label="Make"
              value={filters.make || "any"}
              onChange={(event) =>
                setFilters({ make: event.currentTarget.value })
              }
              options={makeOptions}
            />
          </div>
          <div>
            <Select
              label="Model"
              value={filters.model || "any"}
              onChange={(event) =>
                setFilters({ model: event.currentTarget.value })
              }
              options={modelOptions}
            />
          </div>
          <div>
            <Select
              label="Year"
              value={filters.minYear?.toString() || "any"}
              onChange={(event) => {
                const value = event.currentTarget.value;
                setFilters({ minYear: value === "any" ? undefined : Number(value) });
              }}
              options={[
                { label: "Any year", value: "any" },
                ...years.map((year) => ({ label: `${year}+`, value: year }))
              ]}
            />
          </div>
          <div>
            <Select
              label="Price"
              value={filters.maxPrice?.toString() || "any"}
              onChange={(event) => {
                const value = event.currentTarget.value;
                setFilters({
                  maxPrice: value === "any" ? undefined : Number(value)
                });
              }}
              options={[
                { label: "Any price", value: "any" },
                { label: "Up to $30k", value: 30000 },
                { label: "Up to $60k", value: 60000 },
                { label: "Up to $100k", value: 100000 },
                { label: "Up to $150k", value: 150000 }
              ]}
            />
          </div>
          <div className="flex items-end md:col-span-1">
            <Button type="submit" size="lg" className="w-full gap-2">
              <Search className="h-5 w-5" />
              Search
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
