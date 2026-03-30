"use client";

import { useState } from "react";
import { WriteKudoModal } from "./WriteKudoModal";
import { KudosHeroBanner } from "../KudosHeroBanner";
import { WidgetButton } from "@/components/homepage/WidgetButton";
import type { WriteKudoFormData } from "@/types/kudos";

export function WriteKudoProvider() {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (data: WriteKudoFormData) => {
    console.log("Kudo submitted:", data);
  };

  return (
    <>
      <KudosHeroBanner onComposeClick={() => setIsOpen(true)} />
      <WriteKudoModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={handleSubmit}
      />
      <WidgetButton onWriteKudo={() => setIsOpen(true)} />
    </>
  );
}
