"use client";

import { useEffect } from "react";
import { AwardsSidebar } from "./AwardsSidebar";
import { AwardDetailBlock } from "./AwardDetailBlock";
import { awardDetails } from "@/data/award-details";

const sectionIds = awardDetails.map((a) => a.slug);
const labels = awardDetails.map((a) => a.title);

export function AwardsContent() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);

  return (
    <div className="flex gap-10 lg:gap-[120px]">
      <AwardsSidebar sectionIds={sectionIds} labels={labels} />

      <div className="flex flex-1 flex-col gap-20">
        {awardDetails.map((award) => (
          <AwardDetailBlock key={award.id} award={award} />
        ))}
      </div>
    </div>
  );
}
