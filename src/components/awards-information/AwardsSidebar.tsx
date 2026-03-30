"use client";

import { useActiveSection } from "@/hooks/useActiveSection";

interface AwardsSidebarProps {
  sectionIds: string[];
  labels: string[];
}

export function AwardsSidebar({ sectionIds, labels }: AwardsSidebarProps) {
  const activeId = useActiveSection(sectionIds);

  return (
    <nav
      className="hidden w-[178px] flex-shrink-0 lg:flex lg:flex-col"
      style={{ position: "sticky", top: "100px" }}
      aria-label="Award categories"
    >
      {sectionIds.map((id, index) => {
        const isActive = activeId === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className={`font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 tracking-[0.25px] py-4 transition-colors duration-200 ${
              isActive
                ? "border-b border-[#FFEA9E] text-[#FFEA9E]"
                : "text-white hover:text-[#FFEA9E] hover:opacity-80"
            }`}
          >
            {labels[index]}
          </a>
        );
      })}
    </nav>
  );
}
