import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { HighlightKudoCard } from "../HighlightKudoCard";
import type { HighlightKudo } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const mockCard: HighlightKudo = {
  id: "k1",
  rank: 1,
  sender: {
    id: "u1",
    name: "Nguyễn Văn Anh",
    email: "anh@test.com",
    department: "D4 - Web",
    avatarUrl: "/avatar1.png",
    starRating: 3,
  },
  receiver: {
    id: "u2",
    name: "Trần Thị Bình",
    email: "binh@test.com",
    department: "D1 - Mobile",
    avatarUrl: "/avatar2.png",
    starRating: 4,
  },
  content: "Cảm ơn anh đã hỗ trợ team hoàn thành dự án.",
  category: "IDOL GIỚI TRẺ",
  hashtags: ["#Dedicated", "#Inspiring"],
  media: [{ id: "m1", type: "image", url: "/img.jpg" }],
  heartCount: 1250,
  isHearted: false,
  createdAt: "2025-10-30T18:00:00Z",
};

describe("HighlightKudoCard", () => {
  it("renders sender and receiver names", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Thị Bình")).toBeInTheDocument();
  });

  it("renders content text", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("Cảm ơn anh đã hỗ trợ team hoàn thành dự án.")).toBeInTheDocument();
  });

  it("renders category badge", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("IDOL GIỚI TRẺ")).toBeInTheDocument();
  });

  it("renders heart count", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("1,250")).toBeInTheDocument();
  });

  it("renders hashtags", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Inspiring")).toBeInTheDocument();
  });

  it("renders Xem chi tiết link", () => {
    render(<HighlightKudoCard kudo={mockCard} />);
    expect(screen.getByText("Xem chi tiết")).toBeInTheDocument();
  });
});
