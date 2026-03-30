"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCountdown } from "@/hooks/useCountdown";
import { CountdownTimer } from "@/components/countdown/CountdownTimer";

const EVENT_START_DATE =
  process.env.NEXT_PUBLIC_EVENT_START_DATE || "2025-11-15T09:00:00+07:00";

export default function CountdownPage() {
  const router = useRouter();
  const countdown = useCountdown(EVENT_START_DATE);

  return (
    <div className="relative min-h-screen bg-[#00101A] overflow-hidden flex items-center justify-center">
      {/* Background key visual */}
      <Image
        src="/assets/homepage/hero-bg.png"
        alt=""
        fill
        className="object-cover z-0"
        priority
      />

      {/* Content */}
      <div className="relative z-10">
        <CountdownTimer
          days={countdown.days}
          hours={countdown.hours}
          minutes={countdown.minutes}
          isExpired={countdown.isExpired}
          onExpired={() => router.push("/")}
        />
      </div>
    </div>
  );
}
