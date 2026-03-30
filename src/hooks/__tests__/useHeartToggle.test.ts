import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useHeartToggle } from "../useHeartToggle";

describe("useHeartToggle", () => {
  it("returns initial state", () => {
    const { result } = renderHook(() =>
      useHeartToggle({ kudoId: "k1", initialCount: 100, initialIsHearted: false })
    );
    expect(result.current.isHearted).toBe(false);
    expect(result.current.heartCount).toBe(100);
  });

  it("toggles to hearted and increments count", () => {
    const { result } = renderHook(() =>
      useHeartToggle({ kudoId: "k1", initialCount: 100, initialIsHearted: false })
    );
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isHearted).toBe(true);
    expect(result.current.heartCount).toBe(101);
  });

  it("toggles back to unhearted and decrements count", () => {
    const { result } = renderHook(() =>
      useHeartToggle({ kudoId: "k1", initialCount: 100, initialIsHearted: true })
    );
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isHearted).toBe(false);
    expect(result.current.heartCount).toBe(99);
  });

  it("handles double toggle correctly", () => {
    const { result } = renderHook(() =>
      useHeartToggle({ kudoId: "k1", initialCount: 50, initialIsHearted: false })
    );
    act(() => {
      result.current.toggle();
    });
    act(() => {
      result.current.toggle();
    });
    expect(result.current.isHearted).toBe(false);
    expect(result.current.heartCount).toBe(50);
  });
});
