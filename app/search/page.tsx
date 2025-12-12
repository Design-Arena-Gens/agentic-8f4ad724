"use client";

import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SearchFilters from "@/components/search/SearchFilters";
import SearchResults from "@/components/search/SearchResults";
import { useCarsStore } from "@/store/useCarsStore";

export default function SearchPage() {
  const initialize = useCarsStore((state) => state.initialize);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      <main className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-16 pt-10 lg:flex-row lg:px-8">
        <SearchFilters />
        <SearchResults />
      </main>
      <Footer />
    </div>
  );
}
