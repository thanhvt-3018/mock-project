import { PencilIcon } from "@/components/ui/icons/PencilIcon";

export function KudosInputBar({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 flex-1 h-14 px-6 border border-[#FFEA9E] rounded-full text-left transition-opacity hover:opacity-80"
      aria-label="Compose a new kudos"
    >
      <PencilIcon className="text-[#FFEA9E] w-6 h-6 shrink-0" />
      <span className="text-sm text-[rgba(255,234,158,0.4)]">
        Hôm nay, bạn muốn gửi lời cảm ơn đến ai?
      </span>
    </button>
  );
}
