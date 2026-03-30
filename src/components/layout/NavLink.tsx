import Link from "next/link";

interface NavLinkProps {
  href: string;
  label: string;
  isActive?: boolean;
}

export function NavLink({ href, label, isActive = false }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`font-[family-name:var(--font-montserrat)] font-bold transition-all duration-150 ${
        isActive
          ? "border-b border-[#FFEA9E] px-4 py-4 text-sm tracking-[0.1px] text-[#FFEA9E] [text-shadow:0_4px_4px_rgba(0,0,0,0.25),0_0_6px_#FAE287]"
          : "rounded px-4 py-4 text-base tracking-[0.15px] text-white hover:bg-[rgba(255,234,158,0.1)]"
      }`}
    >
      {label}
    </Link>
  );
}
