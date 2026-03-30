import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { StatsCard } from "../StatsCard";
import type { UserStats } from "@/types/kudos";

const mockStats: UserStats = {
  kudosReceived: 25,
  kudosSent: 18,
  heartsReceived: 142,
  secretBoxesOpened: 3,
  secretBoxesRemaining: 2,
};

describe("StatsCard", () => {
  it("renders all 5 stat labels", () => {
    render(<StatsCard stats={mockStats} />);
    expect(screen.getByText("Số Kudos bạn nhận được")).toBeInTheDocument();
    expect(screen.getByText("Số Kudos bạn đã gửi")).toBeInTheDocument();
    expect(screen.getByText(/Số tim bạn nhận được/)).toBeInTheDocument();
    expect(screen.getByText("Số Secret Box bạn đã mở")).toBeInTheDocument();
    expect(screen.getByText("Số Secret Box chưa mở")).toBeInTheDocument();
  });

  it("renders stat values correctly", () => {
    render(<StatsCard stats={mockStats} />);
    expect(screen.getByText("25")).toBeInTheDocument();
    expect(screen.getByText("18")).toBeInTheDocument();
    expect(screen.getByText("142")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("renders Mở Secret Box button", () => {
    render(<StatsCard stats={mockStats} />);
    expect(screen.getByRole("button", { name: /Mở Secret Box/i })).toBeInTheDocument();
  });

  it("renders divider between hearts and secret boxes", () => {
    const { container } = render(<StatsCard stats={mockStats} />);
    const divider = container.querySelector("hr");
    expect(divider).toBeInTheDocument();
  });

  it("shows zero values when user has no activity", () => {
    const emptyStats: UserStats = {
      kudosReceived: 0,
      kudosSent: 0,
      heartsReceived: 0,
      secretBoxesOpened: 0,
      secretBoxesRemaining: 0,
    };
    render(<StatsCard stats={emptyStats} />);
    const zeros = screen.getAllByText("0");
    expect(zeros).toHaveLength(5);
  });

  it("calls onOpenSecretBox when button is clicked", async () => {
    const user = userEvent.setup();
    const handleOpen = vi.fn();
    render(<StatsCard stats={mockStats} onOpenSecretBox={handleOpen} />);
    await user.click(screen.getByRole("button", { name: /Mở Secret Box/i }));
    expect(handleOpen).toHaveBeenCalledTimes(1);
  });
});
