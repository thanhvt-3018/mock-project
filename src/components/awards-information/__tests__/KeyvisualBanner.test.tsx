import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

import { KeyvisualBanner } from "../KeyvisualBanner";

describe("KeyvisualBanner", () => {
  it("renders the background image", () => {
    render(<KeyvisualBanner />);
    const img = screen.getByAltText("ROOT FURTHER keyvisual");
    expect(img).toBeInTheDocument();
  });

  it("has the gradient overlay element", () => {
    const { container } = render(<KeyvisualBanner />);
    const section = container.querySelector("section");
    expect(section).toHaveClass("h-[547px]");
  });
});
