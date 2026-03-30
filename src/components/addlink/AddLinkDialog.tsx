"use client";

import { useState, useEffect, useRef } from "react";
import { FormField } from "./FormField";
import { CloseIcon } from "@/components/ui/icons/CloseIcon";
import { LinkIcon } from "@/components/ui/icons/LinkIcon";
import {
  linkTextSchema,
  linkUrlSchema,
  type AddLinkDialogProps,
} from "@/types/link";

export function AddLinkDialog({ isOpen, onSave, onCancel }: AddLinkDialogProps) {
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [textError, setTextError] = useState<string | null>(null);
  const [urlError, setUrlError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCancel();
        return;
      }

      // Focus trap
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'input, button, [tabindex]:not([tabindex="-1"])'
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
    // Focus first input on open
    const firstInput = dialogRef.current?.querySelector<HTMLElement>("input");
    firstInput?.focus();

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const validateText = (value: string): string | null => {
    const result = linkTextSchema.safeParse(value);
    return result.success ? null : result.error.issues[0].message;
  };

  const validateUrl = (value: string): string | null => {
    const result = linkUrlSchema.safeParse(value);
    return result.success ? null : result.error.issues[0].message;
  };

  const isFormValid = (): boolean => {
    return (
      linkTextSchema.safeParse(text).success &&
      linkUrlSchema.safeParse(url).success
    );
  };

  const handleTextBlur = () => {
    setTextError(validateText(text));
  };

  const handleUrlBlur = () => {
    setUrlError(validateUrl(url));
  };

  const handleSave = async () => {
    const newTextError = validateText(text);
    const newUrlError = validateUrl(url);
    setTextError(newTextError);
    setUrlError(newUrlError);

    if (newTextError || newUrlError) return;

    setIsSubmitting(true);
    try {
      await onSave({ text, url });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    onCancel();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={handleCancel} />

      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="addlink-title"
        className="relative bg-[#FFF8E1] rounded-3xl p-10 flex flex-col gap-8 w-[752px] max-w-[calc(100vw-32px)] transition-opacity duration-200 ease-out
          max-md:p-6 max-md:gap-6"
      >
        {/* Title */}
        <h2
          id="addlink-title"
          className="text-[32px] font-bold leading-10 font-[family-name:var(--font-montserrat)] text-[#00101A]
            max-md:text-2xl max-md:leading-8"
        >
          Thêm đường dẫn
        </h2>

        {/* Text Field */}
        <FormField label="Nội dung" htmlFor="addlink-text" error={textError}>
          <input
            id="addlink-text"
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={handleTextBlur}
            className={`w-full h-14 px-6 py-4 border rounded-lg bg-white font-[family-name:var(--font-montserrat)] outline-none transition-colors duration-150
              ${textError ? "border-red-500" : "border-[#998C5F]"}
              focus:border-[#00101A]`}
          />
        </FormField>

        {/* URL Field */}
        <FormField label="URL" htmlFor="addlink-url" error={urlError}>
          <input
            id="addlink-url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onBlur={handleUrlBlur}
            className={`w-full h-14 px-6 py-4 border rounded-lg bg-white font-[family-name:var(--font-montserrat)] outline-none transition-colors duration-150
              ${urlError ? "border-red-500" : "border-[#998C5F]"}
              focus:border-[#00101A]`}
          />
        </FormField>

        {/* Button Group */}
        <div className="flex gap-6 w-full max-md:flex-col max-md:gap-3">
          {/* Cancel Button */}
          <button
            type="button"
            onClick={handleCancel}
            className="flex items-center justify-center gap-2 px-10 py-4 border border-[#998C5F] rounded bg-[rgba(255,234,158,0.1)] font-[family-name:var(--font-montserrat)] font-bold text-base leading-6 tracking-[0.15px] text-[#00101A] transition-colors duration-150 hover:bg-[rgba(255,234,158,0.25)] max-md:w-full"
          >
            Hủy
            <CloseIcon />
          </button>

          {/* Save Button */}
          <button
            type="button"
            onClick={handleSave}
            disabled={!isFormValid() || isSubmitting}
            className="flex-1 h-[60px] flex items-center justify-center gap-2 bg-[#FFEA9E] rounded-lg font-[family-name:var(--font-montserrat)] font-bold text-[22px] leading-7 text-[#00101A] transition-all duration-150 hover:bg-[#f5e08e] disabled:opacity-50 disabled:cursor-not-allowed max-md:w-full"
          >
            {isSubmitting ? (
              <span className="animate-spin h-5 w-5 border-2 border-[#00101A] border-t-transparent rounded-full" />
            ) : (
              <>
                Lưu
                <LinkIcon />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
