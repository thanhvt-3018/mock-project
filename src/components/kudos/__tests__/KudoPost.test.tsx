import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { KudoPost } from "../KudoPost";
import type { KudoPost as KudoPostType } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const mockPost: KudoPostType = {
  id: "k1",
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
  content: "Cảm ơn anh đã hỗ trợ team hoàn thành dự án đúng deadline.",
  category: "IDOL GIỚI TRẺ",
  hashtags: ["#Dedicated", "#Inspiring", "#TeamPlayer", "#Passionate", "#Leader"],
  media: [
    { id: "m1", type: "image", url: "/img1.jpg" },
    { id: "m2", type: "image", url: "/img2.jpg" },
  ],
  heartCount: 1250,
  isHearted: false,
  createdAt: "2025-10-30T18:00:00Z",
};

describe("KudoPost", () => {
  it("renders sender and receiver names", () => {
    render(<KudoPost post={mockPost} />);
    expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Thị Bình")).toBeInTheDocument();
  });

  it("renders post content", () => {
    render(<KudoPost post={mockPost} />);
    expect(
      screen.getByText("Cảm ơn anh đã hỗ trợ team hoàn thành dự án đúng deadline.")
    ).toBeInTheDocument();
  });

  it("renders hashtags with max 5 visible", () => {
    render(<KudoPost post={mockPost} />);
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Leader")).toBeInTheDocument();
  });

  it("renders overflow indicator when more than 5 hashtags", () => {
    const postWithManyHashtags = {
      ...mockPost,
      hashtags: ["#A", "#B", "#C", "#D", "#E", "#F"],
    };
    render(<KudoPost post={postWithManyHashtags} />);
    expect(screen.getByText("...")).toBeInTheDocument();
  });

  it("renders heart count", () => {
    render(<KudoPost post={mockPost} />);
    expect(screen.getByText("1,250")).toBeInTheDocument();
  });

  it("renders media section when images exist", () => {
    render(<KudoPost post={mockPost} />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(2);
  });

  it("renders category badge", () => {
    render(<KudoPost post={mockPost} />);
    expect(screen.getByText("IDOL GIỚI TRẺ")).toBeInTheDocument();
  });
});
