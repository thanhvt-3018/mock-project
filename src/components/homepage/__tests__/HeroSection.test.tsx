import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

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

import { HeroSection } from "../HeroSection";

describe("HeroSection", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2025-12-20T10:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders the ROOT FURTHER logo image", () => {
    render(<HeroSection />);
    const logo = screen.getByAltText("ROOT FURTHER — Sun* Annual Awards 2025");
    expect(logo).toBeInTheDocument();
  });

  it("renders the countdown section", () => {
    render(<HeroSection />);
    expect(screen.getByText("Coming soon")).toBeInTheDocument();
  });

  it("renders event info with date and venue", () => {
    render(<HeroSection />);
    expect(screen.getByText(/26\/12\/2025/)).toBeInTheDocument();
  });

  it("renders CTA buttons", () => {
    render(<HeroSection />);
    expect(screen.getByText("ABOUT AWARDS")).toBeInTheDocument();
    expect(screen.getByText("ABOUT KUDOS")).toBeInTheDocument();
  });

  it("CTA buttons have correct links", () => {
    render(<HeroSection />);
    const aboutAwards = screen.getByText("ABOUT AWARDS").closest("a");
    const aboutKudos = screen.getByText("ABOUT KUDOS").closest("a");
    expect(aboutAwards).toHaveAttribute("href", "/awards-information");
    expect(aboutKudos).toHaveAttribute("href", "/kudos");
  });
});
