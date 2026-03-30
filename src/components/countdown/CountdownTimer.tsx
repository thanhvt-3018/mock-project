"use client";

import { useEffect } from "react";

interface CountdownTimerProps {
  days: number;
  hours: number;
  minutes: number;
  isExpired: boolean;
  onExpired: () => void;
}

function DigitCard({ digit }: { digit: string }) {
  return (
    <div
      data-testid="digit-card"
      className="flex items-center justify-center w-20 h-[120px] rounded-xl border border-[rgba(153,140,95,0.5)] text-[96px] text-white font-[family-name:var(--font-montserrat)]
        max-md:w-14 max-md:h-20 max-md:text-[56px]
        max-lg:w-16 max-lg:h-24 max-lg:text-[72px]"
      style={{
        backgroundColor: "rgba(196, 196, 196, 0.3)",
        textShadow: "0 0 10px rgba(255,255,255,0.3)",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {digit}
    </div>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const padded = String(value).padStart(2, "0");
  const [d1, d2] = padded.split("");

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex gap-2 max-md:gap-1">
        <DigitCard digit={d1} />
        <DigitCard digit={d2} />
      </div>
      <span className="text-xl font-bold uppercase tracking-[2px] text-white font-[family-name:var(--font-montserrat)] max-md:text-sm">
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer({
  days,
  hours,
  minutes,
  isExpired,
  onExpired,
}: CountdownTimerProps) {
  useEffect(() => {
    if (isExpired) {
      onExpired();
    }
  }, [isExpired, onExpired]);

  return (
    <div className="flex flex-col items-center">
      <p className="text-[28px] font-bold italic text-white text-center mb-8 font-[family-name:var(--font-montserrat)] max-md:text-xl max-md:mb-6">
        Sự kiện sẽ bắt đầu sau
      </p>
      <div className="flex items-start justify-center gap-10 max-md:gap-6">
        <CountdownUnit value={days} label="DAYS" />
        <CountdownUnit value={hours} label="HOURS" />
        <CountdownUnit value={minutes} label="MINUTES" />
      </div>
    </div>
  );
}
