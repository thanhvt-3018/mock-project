import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { KudosHeroBanner } from "../KudosHeroBanner";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => <img {...props} />,
}));

describe("KudosHeroBanner", () => {
  it("renders subtitle text", () => {
    render(<KudosHeroBanner />);
    expect(screen.getByText("Hệ thống ghi nhận và cảm ơn")).toBeInTheDocument();
  });

  it("renders KUDOS logo text", () => {
    render(<KudosHeroBanner />);
    expect(screen.getByText("KUDOS")).toBeInTheDocument();
  });

  it("renders kudos input bar with placeholder", () => {
    render(<KudosHeroBanner />);
    expect(
      screen.getByText("Hôm nay, bạn muốn gửi lời cảm ơn đến ai?")
    ).toBeInTheDocument();
  });

  it("renders search bar with placeholder", () => {
    render(<KudosHeroBanner />);
    expect(
      screen.getByPlaceholderText("Tìm kiếm profile Sunner")
    ).toBeInTheDocument();
  });

  it("renders pencil icon in input bar", () => {
    const { container } = render(<KudosHeroBanner />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(2);
  });
});
