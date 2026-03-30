import { awardCategories } from "@/data/awards";
import { AwardCard } from "./AwardCard";

export function AwardsSection() {
  return (
    <section className="mx-auto w-full max-w-[1224px] px-4 md:px-0">
      {/* Section Header */}
      <div className="flex flex-col gap-4">
        <p className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-8 text-white">
          Sun* annual awards 2025
        </p>
        {/* Divider */}
        <div className="h-px w-full bg-[#2E3940]" />
        <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-white md:text-4xl">
          Hệ thống giải thưởng
        </h2>
      </div>

      {/* Award Grid */}
      <div className="mt-16 grid grid-cols-2 gap-6 md:mt-20 md:grid-cols-3 md:gap-20">
        {awardCategories.map((award) => (
          <AwardCard key={award.id} award={award} />
        ))}
      </div>
    </section>
  );
}
