"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavLink } from "./NavLink";
import { BellIcon } from "@/components/ui/icons/BellIcon";
import { UserIcon } from "@/components/ui/icons/UserIcon";
import { LanguageSelector } from "@/components/ui/LanguageSelector";

const navItems = [
  { label: "About SAA 2025", href: "/" },
  { label: "Awards Information", href: "/awards-information" },
  { label: "Sun* Kudos", href: "/kudos" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-50 flex h-20 w-full items-center justify-between bg-[rgba(16,20,23,0.8)] px-4 backdrop-blur-sm md:px-10 lg:px-36">
      {/* Left: Logo + Nav */}
      <div className="flex items-center gap-6">
        <Link href="/">
          <Image
            src="/assets/homepage/saa-logo.png"
            alt="SAA Logo"
            width={52}
            height={48}
            className="h-12 w-[52px]"
          />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              isActive={pathname === item.href}
            />
          ))}
        </nav>
      </div>

      {/* Right: Notification, Language, Profile */}
      <div className="flex items-center gap-2">
        {/* Notification Bell */}
        <button
          type="button"
          className="relative rounded p-2.5 text-white transition-colors hover:bg-[rgba(255,234,158,0.1)]"
          aria-label="Notifications"
        >
          <BellIcon />
          {/* Badge dot */}
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D4271D]" />
        </button>

        {/* Language Selector */}
        <LanguageSelector />

        {/* Profile */}
        <button
          type="button"
          className="rounded border border-[#998C5F] p-2.5 text-white transition-colors hover:bg-[rgba(255,234,158,0.1)]"
          aria-label="User profile"
        >
          <UserIcon className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
