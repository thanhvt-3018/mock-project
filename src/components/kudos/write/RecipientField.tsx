"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@/components/ui/icons/ChevronDownIcon";
import { mockSearchUsers } from "@/data/mock-kudos";
import type { UserInfo } from "@/types/kudos";

export function RecipientField({
  value,
  onChange,
  onSelect,
  selectedUser,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  onSelect: (user: UserInfo) => void;
  selectedUser: UserInfo | null;
  error?: string;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filteredUsers = searchQuery.trim()
    ? mockSearchUsers.filter((u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (val: string) => {
    setSearchQuery(val);
    setShowDropdown(val.trim().length > 0);
    onChange(val);
  };

  const handleSelect = (user: UserInfo) => {
    onSelect(user);
    setSearchQuery("");
    setShowDropdown(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowDropdown(false);
    }
  };

  return (
    <div className="flex items-center gap-4 max-md:flex-col max-md:items-start">
      <label className="flex items-center gap-1 shrink-0 font-[family-name:var(--font-montserrat)]">
        <span className="text-[22px] font-bold leading-7 text-[#00101A] max-md:text-lg">
          Người nhận
        </span>
        <span className="text-base font-bold text-[#CF1322]">*</span>
      </label>
      <div className="relative w-[514px] max-md:w-full" ref={dropdownRef}>
        <input
          type="text"
          value={selectedUser ? selectedUser.name : searchQuery}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => {
            if (selectedUser) {
              onSelect(null as unknown as UserInfo);
              setSearchQuery("");
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder="Tìm kiếm"
          aria-label="Người nhận"
          aria-invalid={!!error}
          aria-autocomplete="list"
          className={`w-full h-14 px-6 py-4 pr-12 bg-white border rounded-lg text-base font-bold text-[#00101A] placeholder:text-[#999] placeholder:font-bold font-[family-name:var(--font-montserrat)] outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[#FFEA9E]
            ${error ? "border-red-500" : "border-[#998C5F]"}`}
        />
        <div
          data-testid="recipient-chevron"
          className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
        >
          <ChevronDownIcon className="w-6 h-6 text-[#00101A]" />
        </div>

        {/* Autocomplete Dropdown */}
        {showDropdown && filteredUsers.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#998C5F] rounded-lg shadow-lg z-10 max-h-[200px] overflow-y-auto">
            {filteredUsers.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => handleSelect(user)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#FFF8E1] transition-colors"
              >
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="font-[family-name:var(--font-montserrat)]">
                  <div className="text-sm font-bold text-[#00101A]">
                    {user.name}
                  </div>
                  <div className="text-xs text-[#999]">{user.department}</div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
