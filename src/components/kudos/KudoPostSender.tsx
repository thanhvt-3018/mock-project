import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";
import type { UserInfo } from "@/types/kudos";

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-sm">
      {Array.from({ length: rating }, (_, i) => (
        <span key={i}>⭐</span>
      ))}
    </span>
  );
}

function UserBlock({ user }: { user: UserInfo }) {
  return (
    <div className="flex items-center gap-3">
      <Image
        src={user.avatarUrl}
        alt={user.name}
        width={48}
        height={48}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div className="flex flex-col">
        <span className="text-sm font-bold text-white">{user.name}</span>
        <span className="text-sm text-[#999]">{user.department}</span>
        <StarRating rating={user.starRating} />
      </div>
    </div>
  );
}

export function KudoPostSender({
  sender,
  receiver,
  timestamp,
  category,
}: {
  sender: UserInfo;
  receiver: UserInfo;
  timestamp: string;
  category: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4 flex-wrap">
        <UserBlock user={sender} />
        <ArrowUpRightIcon className="text-white w-6 h-6 shrink-0" />
        <UserBlock user={receiver} />
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-[#999]">{timestamp}</span>
        <span className="text-sm font-bold text-[#FFEA9E]">{category}</span>
      </div>
    </div>
  );
}
