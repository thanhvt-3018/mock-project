import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginFooter } from "../LoginFooter";

describe("LoginFooter", () => {
  it("renders copyright text", () => {
    render(<LoginFooter />);
    expect(
      screen.getByText("Bản quyền thuộc về Sun* © 2025")
    ).toBeInTheDocument();
  });

  it("has a top border divider", () => {
    const { container } = render(<LoginFooter />);
    const footer = container.firstElementChild as HTMLElement;
    expect(footer.className).toContain("border-t");
  });

  it("centers the copyright text", () => {
    const { container } = render(<LoginFooter />);
    const footer = container.firstElementChild as HTMLElement;
    expect(footer.className).toContain("justify-center");
  });

  it("does NOT render nav links or logo", () => {
    render(<LoginFooter />);
    expect(screen.queryByText("About SAA 2025")).not.toBeInTheDocument();
    expect(screen.queryByAltText("SAA Logo")).not.toBeInTheDocument();
  });
});
