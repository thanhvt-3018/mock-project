import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { HeartButton } from "../HeartButton";

describe("HeartButton", () => {
  it("renders heart count", () => {
    render(<HeartButton kudoId="k1" initialCount={1250} initialIsHearted={false} />);
    expect(screen.getByText("1,250")).toBeInTheDocument();
  });

  it("toggles to hearted state on click", async () => {
    const user = userEvent.setup();
    render(<HeartButton kudoId="k1" initialCount={100} initialIsHearted={false} />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByText("101")).toBeInTheDocument();
  });

  it("toggles back to unhearted on second click", async () => {
    const user = userEvent.setup();
    render(<HeartButton kudoId="k1" initialCount={100} initialIsHearted={false} />);
    const button = screen.getByRole("button");
    await user.click(button);
    await user.click(button);
    expect(screen.getByText("100")).toBeInTheDocument();
  });

  it("decrements when already hearted", async () => {
    const user = userEvent.setup();
    render(<HeartButton kudoId="k1" initialCount={100} initialIsHearted={true} />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByText("99")).toBeInTheDocument();
  });

  it("renders filled heart when hearted", () => {
    const { container } = render(
      <HeartButton kudoId="k1" initialCount={100} initialIsHearted={true} />
    );
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("fill", "currentColor");
  });
});
