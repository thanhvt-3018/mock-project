"use client";

import { useState } from "react";

export function useHeartToggle({
  kudoId: _kudoId, // eslint-disable-line @typescript-eslint/no-unused-vars -- reserved for API integration
  initialCount,
  initialIsHearted,
}: {
  kudoId: string;
  initialCount: number;
  initialIsHearted: boolean;
}) {
  const [isHearted, setIsHearted] = useState(initialIsHearted);
  const [heartCount, setHeartCount] = useState(initialCount);

  const toggle = () => {
    setIsHearted((prev) => {
      const next = !prev;
      setHeartCount((count) => (next ? count + 1 : count - 1));
      return next;
    });
  };

  return { isHearted, heartCount, toggle };
}
