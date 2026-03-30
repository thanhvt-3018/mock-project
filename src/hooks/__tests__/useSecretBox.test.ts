import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { useSecretBox } from "../useSecretBox";

describe("useSecretBox", () => {
  it("returns initial state with given count", () => {
    const { result } = renderHook(() => useSecretBox({ initialCount: 5 }));
    expect(result.current.remainingCount).toBe(5);
    expect(result.current.isLoading).toBe(false);
  });

  it("decrements remaining count after successful openBox", async () => {
    const { result } = renderHook(() => useSecretBox({ initialCount: 3 }));
    await act(async () => {
      await result.current.openBox();
    });
    expect(result.current.remainingCount).toBe(2);
    expect(result.current.isLoading).toBe(false);
  });

  it("returns a badge from openBox", async () => {
    const { result } = renderHook(() => useSecretBox({ initialCount: 2 }));
    let badge: unknown;
    await act(async () => {
      badge = await result.current.openBox();
    });
    expect(badge).toBeDefined();
    expect(badge).toHaveProperty("type");
    expect(badge).toHaveProperty("name");
  });

  it("does not decrement when count is 0", async () => {
    const { result } = renderHook(() => useSecretBox({ initialCount: 0 }));
    await act(async () => {
      await result.current.openBox();
    });
    expect(result.current.remainingCount).toBe(0);
  });

  it("sets isLoading during openBox execution", async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useSecretBox({ initialCount: 2 }));

    let openPromise: Promise<unknown>;
    act(() => {
      openPromise = result.current.openBox();
    });
    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      vi.advanceTimersByTime(1000);
      await openPromise;
    });
    expect(result.current.isLoading).toBe(false);
    vi.useRealTimers();
  });

  it("prevents concurrent openBox calls", async () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useSecretBox({ initialCount: 5 }));

    let promise1: Promise<unknown>;
    let promise2: Promise<unknown>;
    act(() => {
      promise1 = result.current.openBox();
      promise2 = result.current.openBox();
    });

    await act(async () => {
      vi.advanceTimersByTime(1000);
      await promise1;
      await promise2;
    });
    // Only one should have decremented
    expect(result.current.remainingCount).toBe(4);
    vi.useRealTimers();
  });
});
