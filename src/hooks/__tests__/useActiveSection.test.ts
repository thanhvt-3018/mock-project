import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock IntersectionObserver
const mockObserve = vi.fn();
const mockUnobserve = vi.fn();
const mockDisconnect = vi.fn();

let observerCallback: IntersectionObserverCallback;

const MockIntersectionObserver = vi.fn(function (
  this: IntersectionObserver,
  callback: IntersectionObserverCallback
) {
  observerCallback = callback;
  this.observe = mockObserve;
  this.unobserve = mockUnobserve;
  this.disconnect = mockDisconnect;
  this.root = null;
  this.rootMargin = "";
  this.thresholds = [];
  this.takeRecords = () => [];
});

vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

import { useActiveSection } from "../useActiveSection";

describe("useActiveSection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns the first section ID as default active", () => {
    const sectionIds = ["top-talent", "top-project", "mvp"];
    const { result } = renderHook(() => useActiveSection(sectionIds));
    expect(result.current).toBe("top-talent");
  });

  it("creates an IntersectionObserver on mount", () => {
    const sectionIds = ["top-talent", "top-project"];

    // Create mock elements
    const mockElement1 = document.createElement("div");
    mockElement1.id = "top-talent";
    document.body.appendChild(mockElement1);
    const mockElement2 = document.createElement("div");
    mockElement2.id = "top-project";
    document.body.appendChild(mockElement2);

    renderHook(() => useActiveSection(sectionIds));

    expect(MockIntersectionObserver).toHaveBeenCalledTimes(1);
    expect(mockObserve).toHaveBeenCalledTimes(2);

    document.body.removeChild(mockElement1);
    document.body.removeChild(mockElement2);
  });

  it("updates active section when an entry intersects", () => {
    const sectionIds = ["top-talent", "top-project"];

    const mockElement = document.createElement("div");
    mockElement.id = "top-project";
    document.body.appendChild(mockElement);

    const { result } = renderHook(() => useActiveSection(sectionIds));

    act(() => {
      observerCallback(
        [
          {
            isIntersecting: true,
            target: mockElement,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver
      );
    });

    expect(result.current).toBe("top-project");

    document.body.removeChild(mockElement);
  });

  it("disconnects observer on unmount", () => {
    const sectionIds = ["top-talent"];
    const { unmount } = renderHook(() => useActiveSection(sectionIds));
    unmount();
    expect(mockDisconnect).toHaveBeenCalledTimes(1);
  });

  it("returns empty string when no section IDs provided", () => {
    const { result } = renderHook(() => useActiveSection([]));
    expect(result.current).toBe("");
  });
});
