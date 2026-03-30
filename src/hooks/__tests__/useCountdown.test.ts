import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useCountdown } from "../useCountdown";

describe("useCountdown", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns correct countdown values for a future date", () => {
    // Set "now" to a fixed point
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));

    const { result } = renderHook(() =>
      useCountdown("2025-12-26T18:00:00Z")
    );

    expect(result.current.days).toBe(6);
    expect(result.current.hours).toBe(8);
    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(false);
  });

  it("returns all zeros and isExpired true when event date has passed", () => {
    vi.setSystemTime(new Date("2025-12-27T00:00:00Z"));

    const { result } = renderHook(() =>
      useCountdown("2025-12-26T18:00:00Z")
    );

    expect(result.current.days).toBe(0);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });

  it("returns all zeros when no target date is provided", () => {
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));

    const { result } = renderHook(() => useCountdown(""));

    expect(result.current.days).toBe(0);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });

  it("updates countdown values when timer ticks (every 60s)", () => {
    vi.setSystemTime(new Date("2025-12-26T17:58:00Z"));

    const { result } = renderHook(() =>
      useCountdown("2025-12-26T18:00:00Z")
    );

    expect(result.current.minutes).toBe(2);
    expect(result.current.isExpired).toBe(false);

    // Advance 60 seconds
    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(result.current.minutes).toBe(1);
    expect(result.current.isExpired).toBe(false);

    // Advance another 60 seconds — should reach zero
    act(() => {
      vi.advanceTimersByTime(60_000);
    });

    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });

  it("handles invalid date string gracefully", () => {
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));

    const { result } = renderHook(() =>
      useCountdown("not-a-date")
    );

    expect(result.current.days).toBe(0);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });

  it("returns exactly zero when event is right now", () => {
    vi.setSystemTime(new Date("2025-12-26T18:00:00Z"));

    const { result } = renderHook(() =>
      useCountdown("2025-12-26T18:00:00Z")
    );

    expect(result.current.days).toBe(0);
    expect(result.current.hours).toBe(0);
    expect(result.current.minutes).toBe(0);
    expect(result.current.isExpired).toBe(true);
  });
});
