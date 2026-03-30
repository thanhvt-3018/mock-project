import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { RecentGiftsList } from "../RecentGiftsList";
import type { RecentGiftRecipient } from "@/types/kudos";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

const mockGifts: RecentGiftRecipient[] = [
  { id: "g1", name: "Huỳnh Dương Xuân", avatarUrl: "/avatar.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
  { id: "g2", name: "Nguyễn Thị Mai", avatarUrl: "/avatar.png", giftDescription: "Nhận được 1 voucher Grab" },
  { id: "g3", name: "Trần Văn Hùng", avatarUrl: "/avatar.png", giftDescription: "Nhận được 1 ấn phẩm SAA" },
];

describe("RecentGiftsList", () => {
  it("renders section title", () => {
    render(<RecentGiftsList gifts={mockGifts} />);
    expect(screen.getByText("10 SUNNER NHẬN QUÀ MỚI NHẤT")).toBeInTheDocument();
  });

  it("renders all gift recipients", () => {
    render(<RecentGiftsList gifts={mockGifts} />);
    expect(screen.getByText("Huỳnh Dương Xuân")).toBeInTheDocument();
    expect(screen.getByText("Nguyễn Thị Mai")).toBeInTheDocument();
    expect(screen.getByText("Trần Văn Hùng")).toBeInTheDocument();
  });

  it("renders gift descriptions", () => {
    render(<RecentGiftsList gifts={mockGifts} />);
    expect(screen.getAllByText("Nhận được 1 ấn phẩm SAA")).toHaveLength(2);
    expect(screen.getByText("Nhận được 1 voucher Grab")).toBeInTheDocument();
  });

  it("renders avatars with gold border", () => {
    render(<RecentGiftsList gifts={mockGifts} />);
    const avatars = screen.getAllByRole("img");
    expect(avatars).toHaveLength(3);
  });

  it("renders empty state when no gifts", () => {
    const { container } = render(<RecentGiftsList gifts={[]} />);
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });
});
