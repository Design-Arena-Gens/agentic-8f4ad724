"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSearch from "@/components/home/HeroSearch";
import FeaturedSection from "@/components/home/FeaturedSection";
import CategoriesGrid from "@/components/home/CategoriesGrid";
import LatestListings from "@/components/home/LatestListings";
import { useCarsStore } from "@/store/useCarsStore";
import { useEffect } from "react";

export default function HomePage() {
  const initialize = useCarsStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-10 lg:px-8">
        <HeroSearch />
        <FeaturedSection />
        <CategoriesGrid />
        <LatestListings />
      </main>
      <Footer />
    </div>
  );
}
