import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";

export function CTAButtons() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:gap-10">
      <Link
        href="/awards-information"
        className="flex h-[60px] items-center gap-2 rounded-lg border border-[#998C5F] bg-[rgba(255,234,158,0.1)] px-6 py-4 font-[family-name:var(--font-montserrat)] text-base font-bold text-white transition-colors duration-200 hover:bg-[#FFEA9E] hover:text-[#00101A]"
      >
        ABOUT AWARDS
        <ArrowUpRightIcon className="h-6 w-6" />
      </Link>
      <Link
        href="/kudos"
        className="flex h-[60px] items-center gap-2 rounded-lg border border-[#998C5F] bg-[rgba(255,234,158,0.1)] px-6 py-4 font-[family-name:var(--font-montserrat)] text-base font-bold text-white transition-colors duration-200 hover:bg-[#FFEA9E] hover:text-[#00101A]"
      >
        ABOUT KUDOS
        <ArrowUpRightIcon className="h-6 w-6" />
      </Link>
    </div>
  );
}
