"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/icons/CloseIcon";
import { SecretBoxImage } from "./SecretBoxImage";

export function SecretBoxModal({
  isOpen,
  remainingCount,
  isLoading,
  onOpenBox,
  onClose,
}: {
  isOpen: boolean;
  remainingCount: number;
  isLoading: boolean;
  onOpenBox: () => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const firstButton = dialogRef.current?.querySelector<HTMLElement>("button");
    firstButton?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const formattedCount = remainingCount.toString().padStart(2, "0");
  const isDisabled = remainingCount === 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        data-testid="secret-box-backdrop"
        className="absolute inset-0 bg-black/70 transition-opacity duration-200 ease-out"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="secret-box-title"
        className="relative w-[652px] max-w-[90vw] bg-[#00101A] rounded-xl p-6 px-[13px] flex flex-col gap-[22px] items-center transition-all duration-200 ease-out
          max-md:p-4 max-md:px-3"
      >
        {/* Title Bar */}
        <div className="w-full flex items-center justify-between">
          <h2
            id="secret-box-title"
            className="flex-1 text-[26px] font-bold leading-[32px] text-[#FFEA9E] text-center font-[family-name:var(--font-montserrat)]
              max-md:text-[20px] max-md:leading-[28px]"
          >
            KHÁM PHÁ SECRET BOX CỦA BẠN
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng modal"
            className="w-[19px] h-[19px] flex items-center justify-center text-white transition-opacity duration-150 hover:opacity-70"
          >
            <CloseIcon className="w-[19px] h-[19px]" />
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-[#2E3940]" />

        {/* Instruction Text */}
        {!isDisabled && (
          <p className="text-[13px] font-bold leading-[20px] tracking-[0.4px] text-white text-center font-[family-name:var(--font-montserrat)]">
            Click vào box để mở
          </p>
        )}

        {/* Gift Box */}
        <SecretBoxImage
          disabled={isDisabled}
          isLoading={isLoading}
          onClick={onOpenBox}
        />

        {/* Divider */}
        <div className="w-full h-px bg-[#2E3940]" />

        {/* Remaining Count */}
        <div className="flex items-center gap-[6px]">
          <span className="text-[13px] font-bold leading-[20px] tracking-[0.4px] text-white font-[family-name:var(--font-montserrat)]">
            Secretbox chưa mở
          </span>
          <span className="text-[29px] font-bold leading-[35px] text-[#FFEA9E] font-[family-name:var(--font-montserrat)]">
            {formattedCount}
          </span>
        </div>
      </div>
    </div>
  );
}
