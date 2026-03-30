import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { GoogleIcon } from "@/components/ui/icons/GoogleIcon";

describe("GoogleIcon", () => {
  it("renders an SVG element", () => {
    const { container } = render(<GoogleIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("viewBox", "0 0 24 24");
  });

  it("accepts className prop", () => {
    const { container } = render(<GoogleIcon className="w-6 h-6" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveClass("w-6", "h-6");
  });

  it("has aria-hidden for accessibility", () => {
    const { container } = render(<GoogleIcon />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("contains the four Google brand color paths", () => {
    const { container } = render(<GoogleIcon />);
    const paths = container.querySelectorAll("path");
    expect(paths.length).toBe(4);
    const fills = Array.from(paths).map((p) => p.getAttribute("fill"));
    expect(fills).toContain("#4285F4");
    expect(fills).toContain("#34A853");
    expect(fills).toContain("#FBBC05");
    expect(fills).toContain("#EA4335");
  });
});
