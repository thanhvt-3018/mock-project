import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { SpotlightBoard } from "../SpotlightBoard";

describe("SpotlightBoard", () => {
  it("renders section header", () => {
    render(<SpotlightBoard />);
    expect(screen.getByText("SPOTLIGHT BOARD")).toBeInTheDocument();
  });

  it("renders total kudos counter", () => {
    render(<SpotlightBoard />);
    expect(screen.getByText("388 KUDOS")).toBeInTheDocument();
  });

  it("renders spotlight names", () => {
    render(<SpotlightBoard />);
    expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
    expect(screen.getByText("Trần Thị Bình")).toBeInTheDocument();
  });

  it("renders search input", () => {
    render(<SpotlightBoard />);
    expect(screen.getByPlaceholderText("Tìm kiếm")).toBeInTheDocument();
  });

  it("renders board container with correct styling", () => {
    const { container } = render(<SpotlightBoard />);
    const board = container.querySelector("[data-testid='spotlight-container']");
    expect(board).toBeInTheDocument();
  });
});
