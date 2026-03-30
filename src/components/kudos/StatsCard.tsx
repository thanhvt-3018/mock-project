import { GiftIcon } from "@/components/ui/icons/GiftIcon";
import type { UserStats } from "@/types/kudos";

function StatRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-white">{label}</span>
      <span className="text-2xl font-bold text-[#FFEA9E]">{value}</span>
    </div>
  );
}

export function StatsCard({ stats, onOpenSecretBox }: { stats: UserStats; onOpenSecretBox?: () => void }) {
  return (
    <div className="flex flex-col gap-4">
      <StatRow label="Số Kudos bạn nhận được" value={stats.kudosReceived} />
      <StatRow label="Số Kudos bạn đã gửi" value={stats.kudosSent} />
      <StatRow label="Số tim bạn nhận được 🧡" value={stats.heartsReceived} />
      <hr className="border-[#2E3940]" />
      <StatRow label="Số Secret Box bạn đã mở" value={stats.secretBoxesOpened} />
      <StatRow label="Số Secret Box chưa mở" value={stats.secretBoxesRemaining} />
      <button
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#FFEA9E] text-[#00101A] text-sm font-bold rounded-lg transition-opacity duration-200 hover:opacity-90"
        aria-label="Mở Secret Box"
        onClick={onOpenSecretBox}
      >
        <span>Mở Secret Box</span>
        <GiftIcon className="text-[#00101A]" />
      </button>
    </div>
  );
}
