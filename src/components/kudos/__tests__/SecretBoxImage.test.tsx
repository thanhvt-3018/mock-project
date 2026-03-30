import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { SecretBoxImage } from "../SecretBoxImage";

describe("SecretBoxImage", () => {
  it("renders box image and sparkle overlay", () => {
    render(<SecretBoxImage disabled={false} isLoading={false} onClick={vi.fn()} />);
    const boxImg = screen.getByAltText("Secret Box gift");
    expect(boxImg).toBeInTheDocument();
    expect(boxImg).toHaveAttribute("src", "/assets/kudos/secret-box-unopened.svg");

    const sparkle = screen.getByAltText("Sparkle effect");
    expect(sparkle).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<SecretBoxImage disabled={false} isLoading={false} onClick={handleClick} />);
    await user.click(screen.getByRole("button"));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<SecretBoxImage disabled={true} isLoading={false} onClick={handleClick} />);
    await user.click(screen.getByRole("button"));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("applies disabled styles when disabled", () => {
    render(<SecretBoxImage disabled={true} isLoading={false} onClick={vi.fn()} />);
    const button = screen.getByRole("button");
    expect(button.className).toContain("opacity-50");
    expect(button.className).toContain("cursor-not-allowed");
  });

  it("applies loading styles when isLoading", () => {
    render(<SecretBoxImage disabled={false} isLoading={true} onClick={vi.fn()} />);
    const button = screen.getByRole("button");
    expect(button.className).toContain("cursor-wait");
    expect(button.className).toContain("pointer-events-none");
  });
});
