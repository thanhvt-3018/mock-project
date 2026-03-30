import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
  }: {
    children: React.ReactNode;
    href: string;
  }) => <a href={href}>{children}</a>,
}));

import { AwardCard } from "../AwardCard";

const mockAward = {
  id: "top-talent",
  slug: "top-talent",
  title: "Top Talent",
  description:
    "Giải thưởng vinh danh những cá nhân xuất sắc nhất, có đóng góp nổi bật trong năm.",
  imageUrl: "/assets/homepage/award-top-talent.png",
};

describe("AwardCard", () => {
  it("renders the award image", () => {
    render(<AwardCard award={mockAward} />);
    const img = screen.getByAltText("Top Talent");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/assets/homepage/award-top-talent.png");
  });

  it("renders the award title", () => {
    render(<AwardCard award={mockAward} />);
    expect(screen.getByText("Top Talent")).toBeInTheDocument();
  });

  it("renders the award description", () => {
    render(<AwardCard award={mockAward} />);
    expect(
      screen.getByText(/Giải thưởng vinh danh/)
    ).toBeInTheDocument();
  });

  it("renders Chi tiết link with correct href", () => {
    render(<AwardCard award={mockAward} />);
    const link = screen.getByText("Chi tiết").closest("a");
    expect(link).toHaveAttribute("href", "/awards-information#top-talent");
  });

  it("description has 2-line clamp class", () => {
    render(<AwardCard award={mockAward} />);
    const desc = screen.getByText(/Giải thưởng vinh danh/);
    expect(desc.className).toContain("line-clamp-2");
  });
});
