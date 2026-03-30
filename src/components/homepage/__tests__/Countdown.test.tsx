import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { Countdown } from "../Countdown";

describe("Countdown", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("displays countdown tiles for days, hours, and minutes", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));

    render(<Countdown targetDate="2025-12-26T18:00:00Z" />);

    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
  });

  it("shows Coming soon label when event is in the future", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));

    render(<Countdown targetDate="2025-12-26T18:00:00Z" />);

    expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });

  it("hides Coming soon label when event has passed", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-27T00:00:00Z"));

    render(<Countdown targetDate="2025-12-26T18:00:00Z" />);

    expect(screen.queryByText("Coming soon")).not.toBeInTheDocument();
  });

  it("displays 00 for all values when event has passed", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-27T00:00:00Z"));

    render(<Countdown targetDate="2025-12-26T18:00:00Z" />);

    const zeros = screen.getAllByText("00");
    expect(zeros).toHaveLength(3);
  });

  it("formats single-digit values with leading zero", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-26T15:55:00Z"));

    render(<Countdown targetDate="2025-12-26T18:00:00Z" />);

    expect(screen.getByText("02")).toBeInTheDocument(); // 2 hours
    expect(screen.getByText("05")).toBeInTheDocument(); // 5 minutes
  });
});
