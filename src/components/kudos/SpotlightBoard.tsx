"use client";

import { useState, useMemo } from "react";
import { SectionHeader } from "./SectionHeader";
import { SearchIcon } from "@/components/ui/icons/SearchIcon";
import { mockSpotlightNames, mockTotalKudos } from "@/data/mock-kudos";

// Deterministic positions based on index for consistent layout
function getPosition(index: number, total: number) {
  const goldenAngle = 137.508;
  const angle = (index * goldenAngle * Math.PI) / 180;
  const radius = 20 + (index / total) * 30;
  const x = 50 + radius * Math.cos(angle);
  const y = 50 + radius * Math.sin(angle);
  return {
    left: `${Math.round(Math.max(5, Math.min(95, x)) * 100) / 100}%`,
    top: `${Math.round(Math.max(10, Math.min(90, y)) * 100) / 100}%`,
  };
}

const sizeMap = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base font-bold",
  xl: "text-lg font-bold",
};

export function SpotlightBoard() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNames = useMemo(() => {
    if (!searchQuery) return mockSpotlightNames;
    return mockSpotlightNames.filter((n) =>
      n.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <section className="flex flex-col gap-8">
      <SectionHeader subtitle="Sun* Annual Awards 2025" heading="SPOTLIGHT BOARD" />

      <div
        data-testid="spotlight-container"
        className="relative w-full h-[400px] md:h-[500px] lg:h-[620px] rounded-3xl overflow-hidden"
        style={{ background: "rgba(9, 36, 50, 0.5)" }}
      >
        {/* Large counter */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="text-6xl md:text-8xl lg:text-[140px] font-bold leading-none select-none font-[family-name:var(--font-montserrat)]"
            style={{ color: "rgba(255, 234, 158, 0.4)" }}
          >
            {mockTotalKudos} KUDOS
          </span>
        </div>

        {/* Name scatter */}
        {filteredNames.map((person, index) => {
          const pos = getPosition(index, mockSpotlightNames.length);
          const isHighlighted = searchQuery && person.name.toLowerCase().includes(searchQuery.toLowerCase());
          return (
            <span
              key={person.id}
              className={`absolute transition-all duration-300 cursor-pointer hover:scale-110 ${sizeMap[person.size]} ${
                isHighlighted
                  ? "text-[#FFEA9E] drop-shadow-[0_0_6px_#FAE287]"
                  : "text-white/70 hover:text-[#FFEA9E]"
              }`}
              style={{ left: pos.left, top: pos.top }}
              title={`${person.name} - ${person.department} (${person.kudosCount} kudos)`}
            >
              {person.name}
            </span>
          );
        })}

        {/* Search bar */}
        <div className="absolute top-4 left-4 flex items-center gap-2 px-4 py-2 bg-black/30 rounded-full border border-[#2E3940]">
          <SearchIcon className="text-[#999] w-4 h-4" />
          <input
            type="text"
            placeholder="Tìm kiếm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-white placeholder-[#999] outline-none w-32"
          />
        </div>
      </div>
    </section>
  );
}
