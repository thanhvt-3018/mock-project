import { render, screen, fireEvent } from "@testing-library/react";
import { DanhHieuField } from "../DanhHieuField";

describe("DanhHieuField", () => {
  const defaultProps = {
    value: "",
    onChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders label "Danh hiệu" with red asterisk', () => {
    render(<DanhHieuField {...defaultProps} />);
    expect(screen.getByText("Danh hiệu")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it('renders input with placeholder "Dành tặng một danh hiệu cho đồng đội"', () => {
    render(<DanhHieuField {...defaultProps} />);
    expect(
      screen.getByPlaceholderText("Dành tặng một danh hiệu cho đồng đội")
    ).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(<DanhHieuField {...defaultProps} />);
    expect(
      screen.getByText(/Ví dụ: Người truyền động lực cho tôi/i)
    ).toBeInTheDocument();
  });

  it("calls onChange when typing", () => {
    render(<DanhHieuField {...defaultProps} />);
    const input = screen.getByPlaceholderText(
      "Dành tặng một danh hiệu cho đồng đội"
    );
    fireEvent.change(input, { target: { value: "Best Mentor" } });
    expect(defaultProps.onChange).toHaveBeenCalledWith("Best Mentor");
  });

  it("shows error state when error prop is set", () => {
    render(<DanhHieuField {...defaultProps} error="Required" />);
    const input = screen.getByPlaceholderText(
      "Dành tặng một danh hiệu cho đồng đội"
    );
    expect(input).toHaveClass("border-red-500");
  });
});
