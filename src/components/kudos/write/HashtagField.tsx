"use client";

import { useState, useRef, useEffect } from "react";

export function HashtagField({
  hashtags,
  availableHashtags,
  onAdd,
  onRemove,
  error,
}: {
  hashtags: string[];
  availableHashtags: string[];
  onAdd: (hashtag: string) => void;
  onRemove: (hashtag: string) => void;
  error?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredHashtags = availableHashtags.filter(
    (h) => !hashtags.includes(h)
  );

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-4 flex-wrap">
        <label className="flex items-center gap-1 shrink-0 h-12 font-[family-name:var(--font-montserrat)]">
          <span className="text-[22px] font-bold leading-7 text-[#00101A]">
            Hashtag
          </span>
          <span className="text-base font-bold text-[#CF1322]">*</span>
        </label>

        {/* Chips */}
        {hashtags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-2 h-12 px-4 border border-[#998C5F] rounded-full text-base font-bold text-[#00101A] font-[family-name:var(--font-montserrat)]"
          >
            {tag}
            <button
              type="button"
              aria-label={`Remove ${tag}`}
              onClick={() => onRemove(tag)}
              className="text-[#00101A] hover:text-[#CF1322] transition-colors"
            >
              ✕
            </button>
          </span>
        ))}

        {/* Add Button + Dropdown */}
        {hashtags.length < 5 && (
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col items-center justify-center h-12 px-4 border border-[#998C5F] rounded-full text-[#00101A] font-[family-name:var(--font-montserrat)] hover:bg-[rgba(255,234,158,0.1)] transition-colors"
            >
              <span className="text-base font-bold">+ Hashtag</span>
              <span className="text-[11px] font-bold text-[#999]">
                Tối đa 5
              </span>
            </button>

            {isOpen && filteredHashtags.length > 0 && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-[#998C5F] rounded-lg shadow-lg z-10 max-h-[200px] overflow-y-auto min-w-[160px]">
                {filteredHashtags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      onAdd(tag);
                      setIsOpen(false);
                    }}
                    className="w-full px-4 py-2 text-left text-sm font-bold text-[#00101A] hover:bg-[#FFF8E1] font-[family-name:var(--font-montserrat)] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm font-bold text-[#E46060] font-[family-name:var(--font-montserrat)]">
          {error}
        </p>
      )}
    </div>
  );
}
