import { render, screen, fireEvent } from "@testing-library/react";
import { AnonymousToggle } from "../AnonymousToggle";

describe("AnonymousToggle", () => {
  const defaultProps = {
    checked: false,
    onChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders checkbox unchecked by default", () => {
    render(<AnonymousToggle {...defaultProps} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
  });

  it('renders label "Gửi lời cám ơn và ghi nhận ẩn danh"', () => {
    render(<AnonymousToggle {...defaultProps} />);
    expect(
      screen.getByText("Gửi lời cám ơn và ghi nhận ẩn danh")
    ).toBeInTheDocument();
  });

  it("clicking toggles checked state", () => {
    render(<AnonymousToggle {...defaultProps} />);
    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(defaultProps.onChange).toHaveBeenCalled();
  });

  it("renders checked when checked prop is true", () => {
    render(<AnonymousToggle {...defaultProps} checked={true} />);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeChecked();
  });
});
