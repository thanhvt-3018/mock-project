import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SectionHeader } from "../SectionHeader";

describe("SectionHeader", () => {
  it("renders subtitle text", () => {
    render(<SectionHeader subtitle="Sun* Annual Awards 2025" heading="HIGHLIGHT KUDOS" />);
    expect(screen.getByText("Sun* Annual Awards 2025")).toBeInTheDocument();
  });

  it("renders heading text", () => {
    render(<SectionHeader subtitle="Sun* Annual Awards 2025" heading="ALL KUDOS" />);
    expect(screen.getByText("ALL KUDOS")).toBeInTheDocument();
  });

  it("renders divider between subtitle and heading", () => {
    const { container } = render(
      <SectionHeader subtitle="Sun* Annual Awards 2025" heading="SPOTLIGHT BOARD" />
    );
    const divider = container.querySelector("hr");
    expect(divider).toBeInTheDocument();
  });

  it("applies gold color to heading", () => {
    render(<SectionHeader subtitle="Sun* Annual Awards 2025" heading="HIGHLIGHT KUDOS" />);
    const heading = screen.getByText("HIGHLIGHT KUDOS");
    expect(heading).toHaveClass("text-[#FFEA9E]");
  });

  it("renders as section element with correct structure", () => {
    const { container } = render(
      <SectionHeader subtitle="Sun* Annual Awards 2025" heading="ALL KUDOS" />
    );
    const section = container.firstElementChild;
    expect(section).toBeTruthy();
    expect(section?.children.length).toBeGreaterThanOrEqual(3);
  });
});
