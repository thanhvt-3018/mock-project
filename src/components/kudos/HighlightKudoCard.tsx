import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";
import { HeartButton } from "./HeartButton";
import type { HighlightKudo } from "@/types/kudos";

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${hours}:${minutes} - ${month}/${day}/${year}`;
}

export function HighlightKudoCard({ kudo, onViewDetail }: { kudo: HighlightKudo; onViewDetail?: (kudo: HighlightKudo) => void }) {
  return (
    <div className="w-[350px] shrink-0 rounded-3xl border border-[#2E3940] bg-[#00101A] overflow-hidden flex flex-col">
      {/* Sender → Receiver */}
      <div className="flex items-center gap-3 p-4 pb-0">
        <Image
          src={kudo.sender.avatarUrl}
          alt={kudo.sender.name}
          width={40}
          height={40}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white">{kudo.sender.name}</span>
          <span className="text-xs text-[#999]">{kudo.sender.department}</span>
        </div>
        <ArrowUpRightIcon className="text-white w-5 h-5 shrink-0" />
        <Image
          src={kudo.receiver.avatarUrl}
          alt={kudo.receiver.name}
          width={40}
          height={40}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <span className="text-sm font-bold text-white">{kudo.receiver.name}</span>
          <span className="text-xs text-[#999]">{kudo.receiver.department}</span>
        </div>
      </div>

      {/* Media preview */}
      {kudo.media.length > 0 && (
        <div className="px-4 pt-3">
          <Image
            src={kudo.media[0].thumbnailUrl ?? kudo.media[0].url}
            alt="Kudos media"
            width={350}
            height={200}
            className="w-full h-[200px] object-cover rounded-lg"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#999]">{formatTimestamp(kudo.createdAt)}</span>
          <span className="text-sm font-bold text-[#FFEA9E]">{kudo.category}</span>
        </div>
        <p className="text-sm text-white line-clamp-3">{kudo.content}</p>
        <div className="flex flex-wrap gap-1">
          {kudo.hashtags.map((tag) => (
            <span key={tag} className="text-sm font-bold text-[#FFEA9E]">{tag}</span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-4 pb-4 text-sm font-bold">
        <HeartButton kudoId={kudo.id} initialCount={kudo.heartCount} initialIsHearted={kudo.isHearted} />
        <button
          type="button"
          onClick={() => onViewDetail?.(kudo)}
          className="text-white cursor-pointer hover:text-[#FFEA9E] flex items-center gap-1 bg-transparent border-none text-sm font-bold"
        >
          Xem chi tiết
          <ArrowUpRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
