"use client";

import { useState, useCallback } from "react";
import { ChevronLeftIcon } from "@/components/ui/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "@/components/ui/icons/ChevronRightIcon";
import { HighlightKudoCard } from "./HighlightKudoCard";
import type { HighlightKudo } from "@/types/kudos";

export function KudosCarousel({ kudos, onViewDetail }: { kudos: HighlightKudo[]; onViewDetail?: (kudo: HighlightKudo) => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const total = kudos.length;

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    },
    [goPrev, goNext]
  );

  return (
    <div
      className="flex flex-col gap-6"
      role="region"
      aria-label="Highlight Kudos Carousel"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Carousel track */}
      <div className="relative">
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-400 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (350 + 24)}px)` }}
          >
            {kudos.map((kudo) => (
              <HighlightKudoCard key={kudo.id} kudo={kudo} onViewDetail={onViewDetail} />
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        {total > 1 && (
          <>
            <button
              onClick={goPrev}
              disabled={currentIndex === 0}
              aria-label="Previous slide"
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-white disabled:opacity-30 transition-opacity z-10"
            >
              <ChevronLeftIcon />
            </button>
            <button
              onClick={goNext}
              disabled={currentIndex === total - 1}
              aria-label="Next slide"
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-12 h-12 rounded-full bg-black/50 flex items-center justify-center text-white disabled:opacity-30 transition-opacity z-10"
            >
              <ChevronRightIcon />
            </button>
          </>
        )}
      </div>

      {/* Pagination */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={goPrev}
            disabled={currentIndex === 0}
            aria-label="Previous page"
            className="text-white disabled:opacity-30"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <span className="text-base font-bold text-white">
            {currentIndex + 1}/{total}
          </span>
          <button
            onClick={goNext}
            disabled={currentIndex === total - 1}
            aria-label="Next page"
            className="text-white disabled:opacity-30"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
