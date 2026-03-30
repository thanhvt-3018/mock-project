"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/ChevronDownIcon";

interface FilterOption {
  id: string;
  name: string;
}

export function FilterDropdown({
  label,
  options,
  onSelect,
}: {
  label: string;
  options: FilterOption[];
  onSelect: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id: string) => {
    onSelect(id);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 border border-[#2E3940] rounded-lg text-sm font-bold text-white transition-colors hover:border-[#FFEA9E]"
      >
        <span>{label}</span>
        <ChevronDownIcon className="text-white" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 min-w-[200px] bg-[#00101A] border border-[#2E3940] rounded-lg shadow-lg z-20 py-1">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className="w-full text-left px-4 py-2 text-sm text-white hover:bg-[rgba(255,234,158,0.1)] transition-colors"
            >
              {option.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
