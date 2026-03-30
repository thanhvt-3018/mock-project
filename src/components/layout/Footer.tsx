import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  { label: "About SAA 2025", href: "/" },
  { label: "Awards Information", href: "/awards-information" },
  { label: "Sun* Kudos", href: "/kudos" },
  { label: "Tiêu chuẩn chung", href: "/standards" },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-[#2E3940] px-4 py-10 md:px-[90px]">
      <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
        {/* Left: Logo + Nav */}
        <div className="flex flex-col items-center gap-6 md:flex-row md:gap-12">
          <Link href="/">
            <Image
              src="/assets/homepage/saa-logo-footer.png"
              alt="SAA Logo"
              width={69}
              height={64}
              className="h-16 w-[69px]"
            />
          </Link>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white transition-colors hover:text-[#FFEA9E] md:text-base"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Copyright */}
        <p className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white md:text-base">
          Bản quyền thuộc về Sun* © 2025
        </p>
      </div>
    </footer>
  );
}
