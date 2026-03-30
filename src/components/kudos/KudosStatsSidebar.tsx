"use client";

import { useState } from "react";
import { StatsCard } from "./StatsCard";
import { RecentGiftsList } from "./RecentGiftsList";
import { SecretBoxModal } from "./SecretBoxModal";
import { useSecretBox } from "@/hooks/useSecretBox";
import { mockUserStats, mockRecentGifts } from "@/data/mock-kudos";
import type { UserStats, RecentGiftRecipient } from "@/types/kudos";

export function KudosStatsSidebar({
  stats = mockUserStats,
  gifts = mockRecentGifts,
}: {
  stats?: UserStats;
  gifts?: RecentGiftRecipient[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { remainingCount, isLoading, openBox } = useSecretBox({
    initialCount: stats.secretBoxesRemaining,
  });

  return (
    <>
      <aside className="w-[350px] shrink-0 sticky top-[100px] hidden lg:flex flex-col gap-8 self-start">
        <StatsCard stats={stats} onOpenSecretBox={() => setIsModalOpen(true)} />
        <RecentGiftsList gifts={gifts} />
      </aside>

      <SecretBoxModal
        isOpen={isModalOpen}
        remainingCount={remainingCount}
        isLoading={isLoading}
        onOpenBox={openBox}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
