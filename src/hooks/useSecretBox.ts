"use client";

import { useState, useCallback, useRef } from "react";
import { mockOpenSecretBox } from "@/data/mock-kudos";
import type { Badge } from "@/types/kudos";

export function useSecretBox({ initialCount }: { initialCount: number }) {
  const [remainingCount, setRemainingCount] = useState(initialCount);
  const [isLoading, setIsLoading] = useState(false);
  const isOpeningRef = useRef(false);

  const openBox = useCallback(async (): Promise<Badge | null> => {
    if (remainingCount <= 0 || isOpeningRef.current) return null;

    isOpeningRef.current = true;
    setIsLoading(true);

    try {
      const result = await mockOpenSecretBox(`sb-${Date.now()}`, remainingCount);
      setRemainingCount(result.remainingCount);
      return result.badge;
    } finally {
      setIsLoading(false);
      isOpeningRef.current = false;
    }
  }, [remainingCount]);

  return { remainingCount, isLoading, openBox };
}
