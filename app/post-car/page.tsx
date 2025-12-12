"use client";

import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CarListingForm from "@/components/post/CarListingForm";
import { useCarsStore } from "@/store/useCarsStore";

export default function PostCarPage() {
  const initialize = useCarsStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-10 lg:px-0">
        <CarListingForm />
      </main>
      <Footer />
    </div>
  );
}
