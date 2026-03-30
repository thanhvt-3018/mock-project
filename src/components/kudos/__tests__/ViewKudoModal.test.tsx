import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ViewKudoModal } from "../ViewKudoModal";
import type { KudoPost } from "@/types/kudos";

const mockPost: KudoPost = {
  id: "k1",
  sender: {
    id: "u1",
    name: "Huỳnh Dương Xuân Nhật",
    email: "nhat@sun.com",
    department: "CECV2",
    avatarUrl: "/avatar1.png",
    starRating: 3,
  },
  receiver: {
    id: "u2",
    name: "Huỳnh Dương Xuân Nhật B",
    email: "nhatb@sun.com",
    department: "CECV3",
    avatarUrl: "/avatar2.png",
    starRating: 5,
  },
  content: "Cảm ơn sự chăm chỉ và cần mẫn của em.",
  category: "Legend Hero",
  hashtags: ["#Dedicated", "#Inspiring"],
  media: [
    { id: "m1", type: "image", url: "/img1.jpg" },
    { id: "m2", type: "image", url: "/img2.jpg" },
  ],
  heartCount: 10,
  isHearted: false,
  createdAt: "2025-10-30T10:00:00Z",
};

const defaultProps = {
  isOpen: true,
  onClose: vi.fn(),
  kudoPost: mockPost,
};

describe("ViewKudoModal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders when isOpen is true", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("does not render when isOpen is false", () => {
    render(<ViewKudoModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders sender name and department", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("Huỳnh Dương Xuân Nhật")).toBeInTheDocument();
    expect(screen.getByText("CECV2")).toBeInTheDocument();
  });

  it("renders receiver name and department", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("Huỳnh Dương Xuân Nhật B")).toBeInTheDocument();
    expect(screen.getByText("CECV3")).toBeInTheDocument();
  });

  it("renders category badges", () => {
    render(<ViewKudoModal {...defaultProps} />);
    const badges = screen.getAllByText("Legend Hero");
    expect(badges.length).toBeGreaterThanOrEqual(2);
  });

  it("renders content text", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("Cảm ơn sự chăm chỉ và cần mẫn của em.")).toBeInTheDocument();
  });

  it("renders hashtags in gold", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Inspiring")).toBeInTheDocument();
  });

  it("renders HeartButton with count", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("renders Đóng close button", () => {
    render(<ViewKudoModal {...defaultProps} />);
    expect(screen.getByText("Đóng")).toBeInTheDocument();
  });

  it("calls onClose when Đóng is clicked", () => {
    render(<ViewKudoModal {...defaultProps} />);
    fireEvent.click(screen.getByText("Đóng"));
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("calls onClose on Escape key", () => {
    render(<ViewKudoModal {...defaultProps} />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("calls onClose on overlay click", () => {
    render(<ViewKudoModal {...defaultProps} />);
    fireEvent.click(screen.getByTestId("view-kudo-overlay"));
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it('has role="dialog" and aria-modal="true"', () => {
    render(<ViewKudoModal {...defaultProps} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
  });

  it("renders image thumbnails", () => {
    render(<ViewKudoModal {...defaultProps} />);
    const images = screen.getAllByRole("img");
    // 2 avatars + 2 media thumbnails = 4
    expect(images.length).toBeGreaterThanOrEqual(4);
  });
});
