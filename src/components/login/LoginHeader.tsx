import Image from "next/image";
import { LanguageSelector } from "@/components/ui/LanguageSelector";

export function LoginHeader() {
  return (
    <header className="fixed top-0 z-50 flex h-20 w-full items-center justify-between px-4 md:px-10 lg:px-36" style={{ backgroundColor: "rgba(11, 15, 18, 0.8)" }}>
      <Image
        src="/assets/homepage/saa-logo.png"
        alt="SAA Logo"
        width={52}
        height={48}
        priority
      />

      <LanguageSelector />
    </header>
  );
}
