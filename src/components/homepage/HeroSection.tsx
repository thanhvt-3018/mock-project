import Image from "next/image";
import { Countdown } from "./Countdown";
import { EventInfo } from "./EventInfo";
import { CTAButtons } from "./CTAButtons";

const TARGET_DATE =
  process.env.NEXT_PUBLIC_EVENT_DATETIME || "2025-12-26T18:00:00+07:00";

export function HeroSection() {
  return (
    <section aria-label="Hero" className="relative flex min-h-screen w-full items-end overflow-hidden">
      {/* Background image */}
      <Image
        src="/assets/homepage/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(12deg, #00101A 23.7%, rgba(0, 18, 29, 0.46) 38.34%, rgba(0, 19, 32, 0.00) 48.92%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1224px] flex-col items-start gap-10 px-4 pb-24 pt-40 md:px-0">
        <h1>
          <Image
            src="/assets/homepage/root-further-logo.png"
            alt="ROOT FURTHER — Sun* Annual Awards 2025"
            width={451}
            height={200}
            className="h-auto w-[280px] md:w-[451px]"
          />
        </h1>

        <Countdown targetDate={TARGET_DATE} />

        <EventInfo />

        <CTAButtons />
      </div>
    </section>
  );
}
