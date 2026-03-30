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

import { AwardsSection } from "../AwardsSection";

describe("AwardsSection", () => {
  it("renders the section caption", () => {
    render(<AwardsSection />);
    expect(
      screen.getByText("Sun* annual awards 2025")
    ).toBeInTheDocument();
  });

  it("renders the section heading", () => {
    render(<AwardsSection />);
    expect(
      screen.getByText("Hệ thống giải thưởng")
    ).toBeInTheDocument();
  });

  it("renders all 6 award cards", () => {
    render(<AwardsSection />);
    expect(screen.getByText("Top Talent")).toBeInTheDocument();
    expect(screen.getByText("Top Project")).toBeInTheDocument();
    expect(screen.getByText("Top Project Leader")).toBeInTheDocument();
    expect(screen.getByText("Best Manager")).toBeInTheDocument();
    expect(screen.getByText("Signature 2025 - Creator")).toBeInTheDocument();
    expect(screen.getByText("MVP")).toBeInTheDocument();
  });

  it("renders 6 Chi tiết links", () => {
    render(<AwardsSection />);
    const links = screen.getAllByText("Chi tiết");
    expect(links).toHaveLength(6);
  });
});
