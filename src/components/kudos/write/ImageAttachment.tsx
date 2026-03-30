"use client";

import { useRef } from "react";
import type { ImageAttachmentItem } from "@/types/kudos";

export function ImageAttachment({
  images,
  onAdd,
  onRemove,
}: {
  images: ImageAttachmentItem[];
  onAdd: (file: File, previewUrl: string) => void;
  onRemove: (index: number) => void;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    onAdd(file, previewUrl);
    e.target.value = "";
  };

  return (
    <div className="flex items-center gap-4 flex-wrap">
      <span className="text-[22px] font-bold leading-7 text-[#00101A] shrink-0 font-[family-name:var(--font-montserrat)]">
        Image
      </span>

      {/* Thumbnails */}
      {images.map((img, index) => (
        <div
          key={index}
          data-testid={`image-thumbnail-${index}`}
          className="relative w-20 h-20 rounded-[18px] border border-[#998C5F] overflow-hidden"
        >
          <img
            src={img.previewUrl}
            alt={`Attachment ${index + 1}`}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label={`Remove image ${index + 1}`}
            onClick={() => onRemove(index)}
            className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4271D] rounded-full flex items-center justify-center text-white text-xs font-bold"
          >
            ✕
          </button>
        </div>
      ))}

      {/* Add Button */}
      {images.length < 5 && (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex flex-col items-center justify-center h-20 px-4 border border-[#998C5F] rounded-[18px] text-[#00101A] font-[family-name:var(--font-montserrat)] hover:bg-[rgba(255,234,158,0.1)] transition-colors"
        >
          <span className="text-base font-bold">+ Image</span>
          <span className="text-[11px] font-bold text-[#999]">Tối đa 5</span>
        </button>
      )}

      <input
        ref={fileInputRef}
        data-testid="image-file-input"
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
