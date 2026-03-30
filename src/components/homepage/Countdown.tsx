"use client";

import { useCountdown } from "@/hooks/useCountdown";
import { CountdownTile } from "./CountdownTile";

interface CountdownProps {
  targetDate: string;
}

export function Countdown({ targetDate }: CountdownProps) {
  const { days, hours, minutes, isExpired } = useCountdown(targetDate);

  return (
    <div className="flex flex-col gap-4">
      {!isExpired && (
        <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold tracking-[0.1px] text-[#FFEA9E]">
          Coming soon
        </span>
      )}
      <div className="flex items-center gap-6 md:gap-10">
        <CountdownTile value={days} label="DAYS" />
        <span className="text-4xl font-bold text-white/40 md:text-6xl">:</span>
        <CountdownTile value={hours} label="HOURS" />
        <span className="text-4xl font-bold text-white/40 md:text-6xl">:</span>
        <CountdownTile value={minutes} label="MINUTES" />
      </div>
    </div>
  );
}
