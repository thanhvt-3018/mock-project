"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/ChevronDownIcon";

interface LanguageOption {
  code: string;
  label: string;
  flag: React.ReactNode;
}

function VNFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="24" height="16" rx="1" fill="#DA251D" />
      <path d="M12 3.5L13.09 6.86H16.59L13.75 8.94L14.84 12.3L12 10.22L9.16 12.3L10.25 8.94L7.41 6.86H10.91L12 3.5Z" fill="#FFCD00" />
    </svg>
  );
}

function ENFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect width="24" height="16" rx="1" fill="#00247D" />
      <path d="M0 0L24 16M24 0L0 16" stroke="white" strokeWidth="2.5" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#CF142B" strokeWidth="1.5" />
      <path d="M12 0V16M0 8H24" stroke="white" strokeWidth="4" />
      <path d="M12 0V16M0 8H24" stroke="#CF142B" strokeWidth="2.5" />
    </svg>
  );
}

const LANGUAGES: LanguageOption[] = [
  { code: "vi", label: "VN", flag: <VNFlag className="w-5 h-3.5 rounded-sm" /> },
  { code: "en", label: "EN", flag: <ENFlag className="w-5 h-3.5 rounded-sm" /> },
];

const LANGUAGES_DROPDOWN: LanguageOption[] = [
  { code: "vi", label: "VN", flag: <VNFlag className="w-6 h-4 rounded-sm" /> },
  { code: "en", label: "EN", flag: <ENFlag className="w-6 h-4 rounded-sm" /> },
];

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? match[1] : undefined;
}

function setCookie(name: string, value: string) {
  document.cookie = `${name}=${value}; path=/; max-age=${365 * 24 * 60 * 60}`;
}

export function LanguageSelector() {
  const [currentLocale, setCurrentLocale] = useState("vi");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = getCookie("NEXT_LOCALE");
    if (saved && (saved === "vi" || saved === "en")) {
      setCurrentLocale(saved);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    setCurrentLocale(code);
    setCookie("NEXT_LOCALE", code);
    setIsOpen(false);
  };

  const currentLang = LANGUAGES.find((l) => l.code === currentLocale) ?? LANGUAGES[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="Switch language"
        className="flex items-center gap-1 rounded px-4 py-2 text-white transition-colors hover:bg-white/10"
      >
        {currentLang.flag}
        <span className="text-base font-bold leading-6 tracking-[0.15px] font-[family-name:var(--font-montserrat)] max-md:hidden">
          {currentLang.label}
        </span>
        <ChevronDownIcon
          className={`h-5 w-5 text-white transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-2 min-w-[120px] overflow-hidden rounded-xl border border-[#998C5F] p-2 z-50"
          style={{ backgroundColor: "rgba(0, 16, 26, 0.95)" }}
        >
          {LANGUAGES_DROPDOWN.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="menuitem"
              onClick={() => handleSelect(lang.code)}
              className={`flex w-full items-center gap-2 rounded-lg px-4 py-3 text-white transition-colors cursor-pointer ${
                currentLocale === lang.code
                  ? "bg-[rgba(255,234,158,0.15)]"
                  : "hover:bg-white/10"
              }`}
            >
              {lang.flag}
              <span className="text-base font-bold font-[family-name:var(--font-montserrat)]">
                {lang.label}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
