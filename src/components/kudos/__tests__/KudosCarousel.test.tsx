import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { KudosCarousel } from "../KudosCarousel";
import type { HighlightKudo } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const createMockKudos = (count: number): HighlightKudo[] =>
  Array.from({ length: count }, (_, i) => ({
    id: `k${i + 1}`,
    rank: i + 1,
    sender: { id: `s${i}`, name: `Sender ${i}`, email: "", department: "D1", avatarUrl: "/a.png", starRating: 3 },
    receiver: { id: `r${i}`, name: `Receiver ${i}`, email: "", department: "D2", avatarUrl: "/b.png", starRating: 4 },
    content: `Content ${i}`,
    category: "CATEGORY",
    hashtags: ["#Tag"],
    media: [],
    heartCount: 100 * (i + 1),
    isHearted: false,
    createdAt: "2025-10-30T18:00:00Z",
  }));

describe("KudosCarousel", () => {
  it("renders carousel cards", () => {
    render(<KudosCarousel kudos={createMockKudos(5)} />);
    expect(screen.getByText("Sender 0")).toBeInTheDocument();
    expect(screen.getByText("Sender 4")).toBeInTheDocument();
  });

  it("shows pagination indicator", () => {
    render(<KudosCarousel kudos={createMockKudos(5)} />);
    expect(screen.getByText("1/5")).toBeInTheDocument();
  });

  it("navigates forward on next click", async () => {
    const user = userEvent.setup();
    render(<KudosCarousel kudos={createMockKudos(5)} />);
    const nextButton = screen.getByLabelText("Next slide");
    await user.click(nextButton);
    expect(screen.getByText("2/5")).toBeInTheDocument();
  });

  it("navigates backward on prev click", async () => {
    const user = userEvent.setup();
    render(<KudosCarousel kudos={createMockKudos(5)} />);
    const nextButton = screen.getByLabelText("Next slide");
    const prevButton = screen.getByLabelText("Previous slide");
    await user.click(nextButton);
    await user.click(prevButton);
    expect(screen.getByText("1/5")).toBeInTheDocument();
  });

  it("hides pagination when only 1 item", () => {
    render(<KudosCarousel kudos={createMockKudos(1)} />);
    expect(screen.queryByText("1/1")).not.toBeInTheDocument();
  });
});
