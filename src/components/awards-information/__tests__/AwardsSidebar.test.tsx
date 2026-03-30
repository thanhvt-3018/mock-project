import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("@/hooks/useActiveSection", () => ({
  useActiveSection: () => "top-talent",
}));

import { AwardsSidebar } from "../AwardsSidebar";

const sectionIds = [
  "top-talent",
  "top-project",
  "top-project-leader",
  "best-manager",
  "signature-2025-creator",
  "mvp",
];

const labels = [
  "Top Talent",
  "Top Project",
  "Top Project Leader",
  "Best Manager",
  "Signature 2025 - Creator",
  "MVP",
];

describe("AwardsSidebar", () => {
  it("renders all 6 sidebar items", () => {
    render(<AwardsSidebar sectionIds={sectionIds} labels={labels} />);
    for (const label of labels) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("marks the active item with gold text", () => {
    render(<AwardsSidebar sectionIds={sectionIds} labels={labels} />);
    const activeItem = screen.getByText("Top Talent");
    expect(activeItem).toHaveClass("text-[#FFEA9E]");
  });

  it("does not mark non-active items with gold text", () => {
    render(<AwardsSidebar sectionIds={sectionIds} labels={labels} />);
    const nonActiveItem = screen.getByText("Best Manager");
    expect(nonActiveItem).not.toHaveClass("text-[#FFEA9E]");
  });

  it("renders as links with hash hrefs for click-to-scroll", () => {
    render(<AwardsSidebar sectionIds={sectionIds} labels={labels} />);
    const link = screen.getByText("Top Talent").closest("a");
    expect(link).toHaveAttribute("href", "#top-talent");
  });

  it("is hidden on mobile via responsive class", () => {
    const { container } = render(
      <AwardsSidebar sectionIds={sectionIds} labels={labels} />
    );
    const nav = container.querySelector("nav");
    expect(nav).toHaveClass("hidden");
    expect(nav).toHaveClass("lg:flex");
  });
});
