"use client";

import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { KudosCarousel } from "./KudosCarousel";
import { FilterDropdown } from "./FilterDropdown";
import { ViewKudoModal } from "./ViewKudoModal";
import { mockHighlightKudos, mockHashtags, mockDepartments } from "@/data/mock-kudos";
import type { KudoPost } from "@/types/kudos";

export function HighlightKudos() {
  const [_selectedHashtag, setSelectedHashtag] = useState<string | null>(null);
  const [_selectedDepartment, setSelectedDepartment] = useState<string | null>(null);
  const [selectedKudo, setSelectedKudo] = useState<KudoPost | null>(null);

  return (
    <section className="flex flex-col gap-8">
      <SectionHeader subtitle="Sun* Annual Awards 2025" heading="HIGHLIGHT KUDOS" />
      <div className="flex items-center gap-3">
        <FilterDropdown
          label="Hashtag"
          options={mockHashtags}
          onSelect={setSelectedHashtag}
        />
        <FilterDropdown
          label="Phòng ban"
          options={mockDepartments}
          onSelect={setSelectedDepartment}
        />
      </div>
      <KudosCarousel kudos={mockHighlightKudos} onViewDetail={setSelectedKudo} />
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
