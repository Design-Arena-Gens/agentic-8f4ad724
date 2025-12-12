"use client";

import { notFound, useParams } from "next/navigation";
import { useEffect, useMemo } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CarGallery from "@/components/car/CarGallery";
import CarSpecs from "@/components/car/CarSpecs";
import SellerCard from "@/components/car/SellerCard";
import ChatPanel from "@/components/chat/ChatPanel";
import { useCarsStore } from "@/store/useCarsStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Heart, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CarDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const initialize = useCarsStore((state) => state.initialize);
  const car = useCarsStore((state) => state.getCarById(id));
  const toggleFavorite = useCarsStore((state) => state.toggleFavorite);
  const isFavorite = useCarsStore((state) => state.isFavorite);

  useEffect(() => {
    initialize();
  }, [initialize]);

  const isFavorited = useMemo(() => (car ? isFavorite(car.id) : false), [car, isFavorite]);

  if (!car) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 space-y-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">{car?.bodyType}</Badge>
                    <Badge variant="success">{car?.condition}</Badge>
                  </div>
                  <h1 className="mt-3 text-3xl font-bold text-slate-900">
                    {car?.year} {car?.make} {car?.model}
                  </h1>
                  <p className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin className="h-4 w-4" />
                    {car?.city}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Asking price
                  </p>
                  <p className="text-3xl font-bold text-primary">
                    ${car?.price.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">
                    Listed on {new Date(car!.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button className="gap-2">Book a virtual tour</Button>
                <Button variant="secondary" className="gap-2">
                  Request inspection report
                </Button>
                <button
                  onClick={() => toggleFavorite(car!.id)}
                  className={cn(
                    "inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:text-primary",
                    isFavorited && "text-amber-500"
                  )}
                >
                  <Heart
                    className={cn("h-5 w-5", isFavorited && "fill-current")}
                  />
                </button>
              </div>
            </div>

            <CarGallery images={car!.images} title={`${car!.make} ${car!.model}`} />
            <CarSpecs car={car!} />

            <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold text-slate-900">
                Vehicle overview
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {car?.description}
              </p>
            </section>

            <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900">
                  Location & delivery options
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  This vehicle is located in {car?.city}. Complimentary delivery
                  is available within 150 miles. Nationwide enclosed shipping can
                  be arranged within 3-5 business days.
                </p>
              </div>
              <iframe
                title="Vehicle location map"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  car!.city
                )}&output=embed`}
                className="h-72 w-full border-t border-slate-200"
                loading="lazy"
              />
            </section>
          </div>

          <div className="flex w-full flex-col gap-6 lg:w-96">
            <SellerCard
              car={car!}
              onStartChat={() => {
                const chatSection = document.getElementById("chat-panel");
                if (chatSection) {
                  chatSection.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />
            <ChatPanel car={car!} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
