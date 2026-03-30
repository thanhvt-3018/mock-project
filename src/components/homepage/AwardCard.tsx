import Image from "next/image";
import Link from "next/link";
import type { AwardCategory } from "@/types/homepage";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";

interface AwardCardProps {
  award: AwardCategory;
}

export function AwardCard({ award }: AwardCardProps) {
  return (
    <div className="group flex flex-col gap-4 transition-transform duration-200 hover:-translate-y-1">
      {/* Image with golden glow ring */}
      <Link href={`/awards-information#${award.slug}`}>
        <div className="relative aspect-square w-full overflow-hidden rounded-full">
          <div className="absolute inset-0 rounded-full shadow-[0_0_20px_rgba(250,226,135,0.3)] transition-shadow duration-200 group-hover:shadow-[0_0_30px_rgba(250,226,135,0.5)]" />
          <Image
            src={award.imageUrl}
            alt={award.title}
            width={354}
            height={354}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>

      {/* Title */}
      <Link href={`/awards-information#${award.slug}`}>
        <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-white transition-colors group-hover:text-[#FFEA9E] md:text-xl">
          {award.title}
        </h3>
      </Link>

      {/* Description */}
      <p className="line-clamp-2 font-[family-name:var(--font-montserrat)] text-sm text-white/70 md:text-base">
        {award.description}
      </p>

      {/* Chi tiết link */}
      <Link
        href={`/awards-information#${award.slug}`}
        className="inline-flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-sm font-bold text-[#FFEA9E] transition-opacity hover:opacity-80"
      >
        Chi tiết
        <ArrowUpRightIcon className="h-5 w-5" />
      </Link>
    </div>
  );
}
