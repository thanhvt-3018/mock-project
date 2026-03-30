import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { SecretBoxModal } from "../SecretBoxModal";

const defaultProps = {
  isOpen: true,
  remainingCount: 5,
  isLoading: false,
  onOpenBox: vi.fn(),
  onClose: vi.fn(),
};

describe("SecretBoxModal", () => {
  it("renders all elements when isOpen is true", () => {
    render(<SecretBoxModal {...defaultProps} />);
    expect(screen.getByText("KHÁM PHÁ SECRET BOX CỦA BẠN")).toBeInTheDocument();
    expect(screen.getByText("Click vào box để mở")).toBeInTheDocument();
    expect(screen.getByText("Secretbox chưa mở")).toBeInTheDocument();
    expect(screen.getByText("05")).toBeInTheDocument();
    expect(screen.getByAltText("Secret Box gift")).toBeInTheDocument();
  });

  it("does not render when isOpen is false", () => {
    render(<SecretBoxModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByText("KHÁM PHÁ SECRET BOX CỦA BẠN")).not.toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<SecretBoxModal {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByLabelText("Đóng modal"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when backdrop is clicked", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<SecretBoxModal {...defaultProps} onClose={onClose} />);
    await user.click(screen.getByTestId("secret-box-backdrop"));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape key is pressed", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<SecretBoxModal {...defaultProps} onClose={onClose} />);
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("displays remaining count zero-padded to 2 digits", () => {
    render(<SecretBoxModal {...defaultProps} remainingCount={3} />);
    expect(screen.getByText("03")).toBeInTheDocument();
  });

  it("displays count as 00 when remainingCount is 0", () => {
    render(<SecretBoxModal {...defaultProps} remainingCount={0} />);
    expect(screen.getByText("00")).toBeInTheDocument();
  });

  it("hides instruction text when remainingCount is 0", () => {
    render(<SecretBoxModal {...defaultProps} remainingCount={0} />);
    expect(screen.queryByText("Click vào box để mở")).not.toBeInTheDocument();
  });

  it("calls onOpenBox when gift box is clicked", async () => {
    const user = userEvent.setup();
    const onOpenBox = vi.fn();
    render(<SecretBoxModal {...defaultProps} onOpenBox={onOpenBox} />);
    await user.click(screen.getByAltText("Secret Box gift"));
    expect(onOpenBox).toHaveBeenCalledTimes(1);
  });

  it("disables gift box click when isLoading", () => {
    render(<SecretBoxModal {...defaultProps} isLoading={true} />);
    const boxButton = screen.getByAltText("Secret Box gift").closest("button");
    expect(boxButton?.className).toContain("pointer-events-none");
  });
});
