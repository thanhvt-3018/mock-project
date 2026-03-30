import Image from "next/image";
import type { RecentGiftRecipient } from "@/types/kudos";

export function RecentGiftsList({ gifts }: { gifts: RecentGiftRecipient[] }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-bold text-[#FFEA9E]">
        10 SUNNER NHẬN QUÀ MỚI NHẤT
      </h3>
      <div className="flex flex-col gap-3">
        {gifts.map((gift) => (
          <div key={gift.id} className="flex items-center gap-3">
            <Image
              src={gift.avatarUrl}
              alt={gift.name}
              width={32}
              height={32}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-[#FFEA9E]"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-white">{gift.name}</span>
              <span className="text-sm text-[#999]">{gift.giftDescription}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
