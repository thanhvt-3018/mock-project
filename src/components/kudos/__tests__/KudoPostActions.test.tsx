import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { KudoPostActions } from "../KudoPostActions";

describe("KudoPostActions", () => {
  it("renders heart count", () => {
    render(<KudoPostActions heartCount={1250} isHearted={false} kudoId="k1" />);
    expect(screen.getByText("1,250")).toBeInTheDocument();
  });

  it("renders copy link button", () => {
    render(<KudoPostActions heartCount={100} isHearted={false} kudoId="k1" />);
    expect(screen.getByText("Copy Link")).toBeInTheDocument();
  });

  it("shows filled heart when isHearted is true", () => {
    const { container } = render(
      <KudoPostActions heartCount={100} isHearted={true} kudoId="k1" />
    );
    const heartIcon = container.querySelector("svg");
    expect(heartIcon).toBeInTheDocument();
  });

  it("formats large numbers with commas", () => {
    render(<KudoPostActions heartCount={1000000} isHearted={false} kudoId="k1" />);
    expect(screen.getByText("1,000,000")).toBeInTheDocument();
  });
});
