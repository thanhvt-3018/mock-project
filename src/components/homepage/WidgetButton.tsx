"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { PencilIcon } from "@/components/ui/icons/PencilIcon";
import { SAAMiniIcon } from "@/components/ui/icons/SAAMiniIcon";
import { CloseIcon } from "@/components/ui/icons/CloseIcon";

export function WidgetButton({
  onWriteKudo,
}: {
  onWriteKudo?: () => void;
} = {}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isExpanded) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsExpanded(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsExpanded(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isExpanded]);

  const handleWriteKudo = () => {
    setIsExpanded(false);
    if (onWriteKudo) {
      onWriteKudo();
    } else {
      router.push("/kudos");
    }
  };

  const handleTheLe = () => {
    setIsExpanded(false);
    router.push("/awards-information");
  };

  if (!isExpanded) {
    return (
      <button
        type="button"
        onClick={() => setIsExpanded(true)}
        className="fixed bottom-5 right-5 z-50 flex h-16 items-center gap-2 rounded-full bg-[#FFEA9E] px-4 text-[#00101A] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] transition-transform duration-150 hover:scale-105"
        aria-label="Quick actions"
      >
        <PencilIcon className="h-6 w-6" />
        <span className="hidden text-sm font-bold sm:inline">/</span>
        <SAAMiniIcon className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3"
    >
      {/* Thể lệ */}
      <button
        type="button"
        onClick={handleTheLe}
        className="flex h-16 items-center gap-2 rounded-xl bg-[#FFEA9E] px-5 py-4 text-base font-bold text-[#00101A] font-[family-name:var(--font-montserrat)] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] transition-all duration-150 hover:brightness-105"
      >
        <SAAMiniIcon className="h-6 w-6" />
        <span>Thể lệ</span>
      </button>

      {/* Viết KUDOS */}
      <button
        type="button"
        onClick={handleWriteKudo}
        className="flex h-16 items-center gap-2 rounded-xl bg-[#FFEA9E] px-5 py-4 text-base font-bold text-[#00101A] font-[family-name:var(--font-montserrat)] shadow-[0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287] transition-all duration-150 hover:brightness-105"
      >
        <PencilIcon className="h-6 w-6" />
        <span>Viết KUDOS</span>
      </button>

      {/* Close button */}
      <button
        type="button"
        onClick={() => setIsExpanded(false)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D4271D] shadow-md transition-colors duration-150 hover:bg-[#B91C15]"
        aria-label="Close menu"
      >
        <CloseIcon className="h-6 w-6 text-white" />
      </button>
    </div>
  );
}
