import { render, screen, fireEvent } from "@testing-library/react";
import { RecipientField } from "../RecipientField";

describe("RecipientField", () => {
  const defaultProps = {
    value: "",
    onChange: vi.fn(),
    onSelect: vi.fn(),
    selectedUser: null,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders label "Người nhận" with red asterisk', () => {
    render(<RecipientField {...defaultProps} />);
    expect(screen.getByText("Người nhận")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it('renders input with placeholder "Tìm kiếm"', () => {
    render(<RecipientField {...defaultProps} />);
    expect(screen.getByPlaceholderText("Tìm kiếm")).toBeInTheDocument();
  });

  it("renders dropdown chevron icon", () => {
    render(<RecipientField {...defaultProps} />);
    const chevron = screen.getByTestId("recipient-chevron");
    expect(chevron).toBeInTheDocument();
  });

  it("calls onChange when typing", () => {
    render(<RecipientField {...defaultProps} />);
    const input = screen.getByPlaceholderText("Tìm kiếm");
    fireEvent.change(input, { target: { value: "Nguyễn" } });
    expect(defaultProps.onChange).toHaveBeenCalledWith("Nguyễn");
  });

  it("shows error state when error prop is set", () => {
    render(<RecipientField {...defaultProps} error="Required" />);
    const input = screen.getByPlaceholderText("Tìm kiếm");
    expect(input).toHaveClass("border-red-500");
  });

  describe("autocomplete", () => {
    it("typing shows filtered dropdown results", () => {
      render(<RecipientField {...defaultProps} />);
      const input = screen.getByPlaceholderText("Tìm kiếm");
      fireEvent.change(input, { target: { value: "Nguyễn" } });
      expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
    });

    it("clicking a result calls onSelect and closes dropdown", () => {
      render(<RecipientField {...defaultProps} />);
      const input = screen.getByPlaceholderText("Tìm kiếm");
      fireEvent.change(input, { target: { value: "Nguyễn" } });
      fireEvent.click(screen.getByText("Nguyễn Văn Anh"));
      expect(defaultProps.onSelect).toHaveBeenCalled();
      expect(defaultProps.onSelect.mock.calls[0][0].name).toBe(
        "Nguyễn Văn Anh"
      );
    });

    it("selected user name shows in field", () => {
      const selectedUser = {
        id: "u1",
        name: "Nguyễn Văn Anh",
        email: "anh@sun-asterisk.com",
        department: "D4 - Web",
        avatarUrl: "/avatar.png",
        starRating: 3,
      };
      render(
        <RecipientField {...defaultProps} selectedUser={selectedUser} />
      );
      const input = screen.getByDisplayValue("Nguyễn Văn Anh");
      expect(input).toBeInTheDocument();
    });

    it("dropdown closes on Escape", () => {
      render(<RecipientField {...defaultProps} />);
      const input = screen.getByPlaceholderText("Tìm kiếm");
      fireEvent.change(input, { target: { value: "Nguyễn" } });
      expect(screen.getByText("Nguyễn Văn Anh")).toBeInTheDocument();
      fireEvent.keyDown(input, { key: "Escape" });
      expect(screen.queryByText("Nguyễn Văn Anh")).not.toBeInTheDocument();
    });
  });
});
