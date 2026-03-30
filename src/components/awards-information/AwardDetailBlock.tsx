import Image from "next/image";
import { PinIcon } from "@/components/ui/icons/PinIcon";
import type { AwardDetail } from "@/types/awards";

interface AwardDetailBlockProps {
  award: AwardDetail;
}

export function AwardDetailBlock({ award }: AwardDetailBlockProps) {
  return (
    <section
      id={award.slug}
      className="flex flex-col gap-10 md:flex-row"
      aria-label={award.title}
    >
      {/* Award Image */}
      <div className="mx-auto flex-shrink-0 md:mx-0">
        <div className="overflow-hidden rounded-2xl border border-[#FFEA9E] shadow-[0_4px_4px_0_rgba(0,0,0,0.25),0_0_6px_0_#FAE287]">
          <Image
            src={award.imageUrl}
            alt={award.title}
            width={336}
            height={336}
            className="h-auto w-full max-w-[336px] md:w-[336px]"
          />
        </div>
      </div>

      {/* Award Content */}
      <div className="flex flex-1 flex-col gap-6">
        {/* Title */}
        <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-8 text-[#FFEA9E]">
          {award.title}
        </h2>

        {/* Description */}
        <p className="text-justify font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 tracking-[0.1px] text-white">
          {award.description}
        </p>

        {/* Award Count Row */}
        <div className="flex flex-wrap items-center gap-1">
          <PinIcon className="text-[#FFEA9E]" />
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 text-white">
            Số lượng giải thưởng:
          </span>
          <span className="font-[family-name:var(--font-montserrat)] text-4xl font-bold leading-[44px] text-[#FFEA9E]">
            {award.awardCount}
          </span>
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 text-[#DBD1C1]">
            {award.awardUnit}
          </span>
        </div>

        {/* Prize Value Section */}
        <div className="flex flex-col gap-2">
          <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 text-white">
            Giá trị giải thưởng:
          </span>
          {award.prizeValues.map((prize, index) => (
            <div key={index} className="flex flex-wrap items-baseline gap-2">
              <span className="font-[family-name:var(--font-montserrat)] text-4xl font-bold leading-[44px] text-[#FFEA9E]">
                {prize.amount}
              </span>
              {prize.label && (
                <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 text-[#DBD1C1]">
                  {prize.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
