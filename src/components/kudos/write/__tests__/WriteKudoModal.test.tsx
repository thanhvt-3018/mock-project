import { render, screen, fireEvent } from "@testing-library/react";
import { WriteKudoModal } from "../WriteKudoModal";

describe("WriteKudoModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    onSubmit: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders when isOpen is true", () => {
    render(<WriteKudoModal {...defaultProps} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not render when isOpen is false", () => {
    render(<WriteKudoModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it('renders title "Gửi lời cám ơn và ghi nhận đến đồng đội"', () => {
    render(<WriteKudoModal {...defaultProps} />);
    expect(
      screen.getByText("Gửi lời cám ơn và ghi nhận đến đồng đội")
    ).toBeInTheDocument();
  });

  it("closes on Escape key", () => {
    render(<WriteKudoModal {...defaultProps} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("closes on overlay click", () => {
    render(<WriteKudoModal {...defaultProps} />);
    const overlay = screen.getByTestId("write-kudo-overlay");
    fireEvent.click(overlay);
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("renders Hủy and Gửi buttons", () => {
    render(<WriteKudoModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: /Hủy/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Gửi/i })).toBeInTheDocument();
  });

  it("Gửi button is always enabled", () => {
    render(<WriteKudoModal {...defaultProps} />);
    expect(screen.getByRole("button", { name: /Gửi/i })).toBeEnabled();
  });

  it('has role="dialog" and aria-modal="true"', () => {
    render(<WriteKudoModal {...defaultProps} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });
});
