"use client";

import { useState } from "react";
import { LinkIcon } from "@/components/ui/icons/LinkIcon";

export function CopyLinkButton({ kudoId }: { kudoId: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const url = `${window.location.origin}/kudos/${kudoId}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="flex items-center gap-1.5 text-sm font-bold text-white transition-colors duration-200 hover:text-[#FFEA9E]"
      aria-label="Copy link to this kudos"
    >
      <LinkIcon className="w-5 h-5" />
      <span>{copied ? "Copied!" : "Copy Link"}</span>
    </button>
  );
}
