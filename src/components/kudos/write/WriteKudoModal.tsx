"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useWriteKudo } from "@/hooks/useWriteKudo";
import { CloseIcon } from "@/components/ui/icons/CloseIcon";
import { SendIcon } from "@/components/ui/icons/SendIcon";
import { RecipientField } from "./RecipientField";
import { KudoEditor } from "./KudoEditor";
import { NicknameField } from "./NicknameField";
import { HashtagField } from "./HashtagField";
import { ImageAttachment } from "./ImageAttachment";
import { AnonymousToggle } from "./AnonymousToggle";
import { mockAvailableHashtags } from "@/data/mock-kudos";
import type { WriteKudoFormData } from "@/types/kudos";

export function WriteKudoModal({
  isOpen,
  onClose,
  onSubmit,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WriteKudoFormData) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const {
    state,
    setRecipient,
    setContent,
    addHashtag,
    removeHashtag,
    addImage,
    removeImage,
    toggleAnonymous,
    setNickname,
    validate,
    reset,
  } = useWriteKudo();

  const charCount = state.content.replace(/<[^>]*>/g, "").trim().length;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, input, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]'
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
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSubmit({
      recipient: state.recipient,
      title: "",
      content: state.content,
      hashtags: state.hashtags,
      images: state.images,
      isAnonymous: state.isAnonymous,
    });
    reset();
    onClose();
  };

  if (!isOpen) return null;

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        data-testid="write-kudo-overlay"
        className="absolute inset-0 bg-[rgba(0,16,26,0.8)]"
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="write-kudo-title"
        className="relative w-[752px] max-h-[90vh] overflow-y-auto p-10 flex flex-col gap-8 rounded-3xl bg-[#FFF8E1]
          max-md:w-[calc(100vw-32px)] max-md:p-6 max-md:gap-6
          max-lg:w-[680px] max-lg:p-8"
      >
        {/* Title */}
        <h2
          id="write-kudo-title"
          className="text-[32px] font-bold leading-10 text-center text-[#00101A] font-[family-name:var(--font-montserrat)]
            max-md:text-2xl"
        >
          Gửi lời cám ơn và ghi nhận đến đồng đội
        </h2>

        {/* Form Fields */}
        <div className="flex flex-col gap-8" data-testid="write-kudo-form">
          <RecipientField
            value=""
            onChange={() => {}}
            onSelect={setRecipient}
            selectedUser={state.recipient}
            error={state.errors.recipient}
          />
          {/* Content Section */}
          <div className="flex flex-col gap-6">
            <KudoEditor content={state.content} onChange={setContent} charCount={charCount} />
            <HashtagField
              hashtags={state.hashtags}
              availableHashtags={mockAvailableHashtags}
              onAdd={addHashtag}
              onRemove={removeHashtag}
              error={state.errors.hashtags}
            />
            <ImageAttachment
              images={state.images}
              onAdd={addImage}
              onRemove={removeImage}
            />
          </div>
          <AnonymousToggle
            checked={state.isAnonymous}
            onChange={toggleAnonymous}
          />
          {state.isAnonymous && (
            <NicknameField
              value={state.nickname}
              onChange={setNickname}
              error={state.errors.nickname}
            />
          )}
        </div>

        {/* Form Error Message */}
        {state.formError && (
          <p
            className="text-base font-bold leading-6 tracking-[0.15px] text-[#CF1322] font-[family-name:var(--font-montserrat)]"
            aria-live="assertive"
            role="alert"
            data-testid="form-error-message"
          >
            {state.formError}
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-6 max-md:flex-col">
          <button
            type="button"
            onClick={handleClose}
            className="flex items-center justify-center gap-1 px-10 py-4 border border-[#998C5F] rounded bg-[rgba(255,234,158,0.1)] text-[#00101A] text-base font-bold font-[family-name:var(--font-montserrat)] transition-colors duration-150 hover:bg-[rgba(255,234,158,0.2)]
              max-md:w-full"
          >
            <CloseIcon className="w-6 h-6" />
            <span>Hủy</span>
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 flex items-center justify-center gap-1 h-[60px] bg-[#FFEA9E] rounded-lg text-[#00101A] text-base font-bold font-[family-name:var(--font-montserrat)] transition-all duration-150 hover:brightness-105
              max-md:w-full"
          >
            <SendIcon className="w-6 h-6" />
            <span>Gửi</span>
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}

// Re-export hook state setters for child components
export type WriteKudoModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WriteKudoFormData) => void;
};
