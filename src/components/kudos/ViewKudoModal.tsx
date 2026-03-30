"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";
import { HeartButton } from "./HeartButton";
import { CopyLinkButton } from "./CopyLinkButton";
import type { KudoPost } from "@/types/kudos";

function formatTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${hours}:${minutes} - ${month}/${day}/${year}`;
}

export function ViewKudoModal({
  isOpen,
  onClose,
  kudoPost,
}: {
  isOpen: boolean;
  onClose: () => void;
  kudoPost: KudoPost;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const imageMedia = kudoPost.media.filter((m) => m.type === "image");

  const modalContent = (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        data-testid="view-kudo-overlay"
        className="absolute inset-0 bg-[rgba(0,16,26,0.8)]"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chi tiết Kudos"
        className="relative w-[752px] max-h-[90vh] overflow-y-auto p-10 flex flex-col gap-6 rounded-3xl
          max-md:w-[calc(100vw-32px)] max-md:p-6 max-md:gap-4
          max-lg:w-[680px] max-lg:p-8"
        style={{ backgroundColor: "rgba(11, 18, 24, 0.95)" }}
      >
        {/* Sender → Receiver */}
        <div className="flex items-start justify-center gap-4 max-md:gap-3">
          {/* Sender */}
          <div className="flex flex-col items-center gap-1 text-center">
            <Image
              src={kudoPost.sender.avatarUrl}
              alt={kudoPost.sender.name}
              width={60}
              height={60}
              className="w-[60px] h-[60px] rounded-full object-cover max-md:w-12 max-md:h-12"
            />
            <span className="text-base font-bold text-white font-[family-name:var(--font-montserrat)]">
              {kudoPost.sender.name}
            </span>
            <span className="text-sm font-medium text-white/70">
              {kudoPost.sender.department}
            </span>
            <span className="text-xs font-bold text-white bg-[#CF1322] rounded-full px-2 py-0.5">
              {kudoPost.category}
            </span>
          </div>

          {/* Arrow */}
          <ArrowUpRightIcon className="text-white w-6 h-6 mt-4 shrink-0" />

          {/* Receiver */}
          <div className="flex flex-col items-center gap-1 text-center">
            <Image
              src={kudoPost.receiver.avatarUrl}
              alt={kudoPost.receiver.name}
              width={60}
              height={60}
              className="w-[60px] h-[60px] rounded-full object-cover max-md:w-12 max-md:h-12"
            />
            <span className="text-base font-bold text-white font-[family-name:var(--font-montserrat)]">
              {kudoPost.receiver.name}
            </span>
            <span className="text-sm font-medium text-white/70">
              {kudoPost.receiver.department}
            </span>
            <span className="text-xs font-bold text-white bg-[#CF1322] rounded-full px-2 py-0.5">
              {kudoPost.category}
            </span>
          </div>
        </div>

        {/* Timestamp */}
        <p className="text-base font-medium text-[#999] font-[family-name:var(--font-montserrat)]">
          {formatTimestamp(kudoPost.createdAt)}
        </p>

        {/* Title */}
        {kudoPost.content && (
          <h3 className="text-base font-bold uppercase text-center text-white tracking-[0.5px] font-[family-name:var(--font-montserrat)]">
            {kudoPost.category}
          </h3>
        )}

        {/* Content Card */}
        <div className="bg-white rounded-xl p-8 max-h-[500px] overflow-y-auto max-md:p-4 max-md:max-h-[300px]">
          <div
            className="text-xl leading-8 text-[#00101A] text-justify font-[family-name:var(--font-montserrat)] max-md:text-base max-md:leading-6"
            dangerouslySetInnerHTML={{ __html: kudoPost.content }}
          />
        </div>

        {/* Image Thumbnails */}
        {imageMedia.length > 0 && (
          <div className="flex gap-2 flex-wrap">
            {imageMedia.map((media) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={media.id}
                src={media.url}
                alt="Kudos media"
                className="w-20 h-20 rounded-xl object-cover max-md:w-16 max-md:h-16"
              />
            ))}
          </div>
        )}

        {/* Hashtags */}
        {kudoPost.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {kudoPost.hashtags.map((tag) => (
              <span
                key={tag}
                className="text-base font-bold text-[#FFEA9E] font-[family-name:var(--font-montserrat)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Action Bar */}
        <div className="flex justify-between items-center pt-4 border-t border-[#2E3940]">
          <HeartButton
            kudoId={kudoPost.id}
            initialCount={kudoPost.heartCount}
            initialIsHearted={kudoPost.isHearted}
          />
          <div className="flex items-center gap-6">
            <CopyLinkButton kudoId={kudoPost.id} />
            <button
              type="button"
              onClick={onClose}
              className="text-base font-bold text-white cursor-pointer hover:text-[#FFEA9E] transition-colors font-[family-name:var(--font-montserrat)]"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
