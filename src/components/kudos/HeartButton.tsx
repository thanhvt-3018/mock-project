"use client";

import { HeartIcon } from "@/components/ui/icons/HeartIcon";
import { useHeartToggle } from "@/hooks/useHeartToggle";

function formatNumber(num: number): string {
  return num.toLocaleString("en-US");
}

export function HeartButton({
  kudoId,
  initialCount,
  initialIsHearted,
}: {
  kudoId: string;
  initialCount: number;
  initialIsHearted: boolean;
}) {
  const { isHearted, heartCount, toggle } = useHeartToggle({
    kudoId,
    initialCount,
    initialIsHearted,
  });

  return (
    <button
      onClick={toggle}
      className="flex items-center gap-1.5 text-sm font-bold transition-all duration-200"
      aria-label={isHearted ? "Unlike this kudos" : "Like this kudos"}
    >
      <HeartIcon
        filled={isHearted}
        className={isHearted ? "text-[#D4271D] scale-110" : "text-[#999]"}
      />
      <span className={isHearted ? "text-[rgba(241,118,118,1)]" : "text-white"}>
        {formatNumber(heartCount)}
      </span>
    </button>
  );
}
