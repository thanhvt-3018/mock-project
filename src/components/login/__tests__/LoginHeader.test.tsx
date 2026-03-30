import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginHeader } from "../LoginHeader";

describe("LoginHeader", () => {
  it("renders the SAA logo image", () => {
    render(<LoginHeader />);
    const logo = screen.getByAltText("SAA Logo");
    expect(logo).toBeInTheDocument();
  });

  it("renders VN language text", () => {
    render(<LoginHeader />);
    expect(screen.getByText("VN")).toBeInTheDocument();
  });

  it("renders the chevron down icon in language selector", () => {
    const { container } = render(<LoginHeader />);
    // ChevronDownIcon renders an SVG
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(1);
  });

  it("does NOT render nav links", () => {
    render(<LoginHeader />);
    expect(screen.queryByText("About SAA 2025")).not.toBeInTheDocument();
    expect(screen.queryByText("Awards Information")).not.toBeInTheDocument();
    expect(screen.queryByText("Sun* Kudos")).not.toBeInTheDocument();
  });

  it("does NOT render notification or profile buttons", () => {
    render(<LoginHeader />);
    expect(screen.queryByLabelText("Notifications")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("User profile")).not.toBeInTheDocument();
  });
});
