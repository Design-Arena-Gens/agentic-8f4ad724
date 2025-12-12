"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  images: string[];
  title: string;
};

export default function CarGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? images.length - 1 : (prev - 1 + images.length) % images.length
    );
  };

  return (
    <div className="rounded-3xl bg-white p-4 shadow-card">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={images[activeIndex]}
          alt={`${title} photo ${activeIndex + 1}`}
          className="h-96 w-full rounded-2xl object-cover"
        />
        <button
          className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg"
          onClick={prev}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-slate-700 shadow-lg"
          onClick={next}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs text-white">
          <ImageIcon className="h-4 w-4" />
          {activeIndex + 1} / {images.length}
        </div>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-3 md:grid-cols-6">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActiveIndex(index)}
            className={cn(
              "overflow-hidden rounded-xl border-2 border-transparent",
              activeIndex === index && "border-primary"
            )}
          >
            <img src={image} alt={`Thumbnail ${index + 1}`} className="h-20 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
