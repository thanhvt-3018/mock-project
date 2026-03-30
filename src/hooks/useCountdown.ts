"use client";

import { useState, useEffect } from "react";
import type { CountdownValues } from "@/types/homepage";

function calculateCountdown(targetDate: string): CountdownValues {
  const expired: CountdownValues = {
    days: 0,
    hours: 0,
    minutes: 0,
    isExpired: true,
  };

  if (!targetDate) return expired;

  const target = new Date(targetDate).getTime();
  if (isNaN(target)) return expired;

  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) return expired;

  const totalMinutes = Math.floor(diff / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return { days, hours, minutes, isExpired: false };
}

export function useCountdown(targetDate: string): CountdownValues {
  const [countdown, setCountdown] = useState<CountdownValues>(() =>
    calculateCountdown(targetDate)
  );

  useEffect(() => {
    if (!targetDate) return;

    const target = new Date(targetDate).getTime();
    if (isNaN(target)) return;

    const tick = () => {
      setCountdown(calculateCountdown(targetDate));
    };

    tick();
    const interval = setInterval(tick, 60_000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return countdown;
}
