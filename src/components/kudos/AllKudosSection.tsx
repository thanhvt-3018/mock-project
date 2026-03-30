"use client";

import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { KudosFeed } from "./KudosFeed";
import { KudosStatsSidebar } from "./KudosStatsSidebar";
import { ViewKudoModal } from "./ViewKudoModal";
import type { KudoPost } from "@/types/kudos";

export function AllKudosSection() {
  const [selectedKudo, setSelectedKudo] = useState<KudoPost | null>(null);

  return (
    <section className="flex flex-col gap-8">
      <SectionHeader subtitle="Sun* Annual Awards 2025" heading="ALL KUDOS" />
      <div className="flex gap-10">
        <div className="flex-1 min-w-0">
          <KudosFeed onViewDetail={setSelectedKudo} />
        </div>
        <KudosStatsSidebar />
      </div>
      {selectedKudo && (
        <ViewKudoModal
          isOpen={!!selectedKudo}
          onClose={() => setSelectedKudo(null)}
          kudoPost={selectedKudo}
        />
      )}
    </section>
  );
}
