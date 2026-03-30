import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CountdownTimer } from "../CountdownTimer";

const defaultProps = {
  days: 0,
  hours: 5,
  minutes: 20,
  isExpired: false,
  onExpired: vi.fn(),
};

describe("CountdownTimer", () => {
  it('renders heading "Sự kiện sẽ bắt đầu sau" in italic', () => {
    render(<CountdownTimer {...defaultProps} />);
    const heading = screen.getByText("Sự kiện sẽ bắt đầu sau");
    expect(heading).toBeInTheDocument();
    expect(heading.className).toContain("italic");
  });

  it("renders 3 unit labels: DAYS, HOURS, MINUTES", () => {
    render(<CountdownTimer {...defaultProps} />);
    expect(screen.getByText("DAYS")).toBeInTheDocument();
    expect(screen.getByText("HOURS")).toBeInTheDocument();
    expect(screen.getByText("MINUTES")).toBeInTheDocument();
  });

  it("renders 6 digit cards total", () => {
    render(<CountdownTimer {...defaultProps} />);
    const cards = screen.getAllByTestId("digit-card");
    expect(cards).toHaveLength(6);
  });

  it("renders correct digits for days=0 hours=5 minutes=20", () => {
    render(<CountdownTimer {...defaultProps} />);
    const cards = screen.getAllByTestId("digit-card");
    const digits = cards.map((c) => c.textContent);
    // 00 05 20
    expect(digits).toEqual(["0", "0", "0", "5", "2", "0"]);
  });

  it("zero-pads single digit values", () => {
    render(<CountdownTimer {...defaultProps} days={3} hours={1} minutes={7} />);
    const cards = screen.getAllByTestId("digit-card");
    const digits = cards.map((c) => c.textContent);
    // 03 01 07
    expect(digits).toEqual(["0", "3", "0", "1", "0", "7"]);
  });

  it("renders unit labels in uppercase", () => {
    render(<CountdownTimer {...defaultProps} />);
    const labels = ["DAYS", "HOURS", "MINUTES"];
    labels.forEach((label) => {
      const el = screen.getByText(label);
      expect(el.className).toContain("uppercase");
    });
  });

  it("calls onExpired when isExpired is true", () => {
    const onExpired = vi.fn();
    render(<CountdownTimer {...defaultProps} isExpired={true} onExpired={onExpired} />);
    expect(onExpired).toHaveBeenCalled();
  });

  it("does NOT call onExpired when isExpired is false", () => {
    const onExpired = vi.fn();
    render(<CountdownTimer {...defaultProps} isExpired={false} onExpired={onExpired} />);
    expect(onExpired).not.toHaveBeenCalled();
  });
});
