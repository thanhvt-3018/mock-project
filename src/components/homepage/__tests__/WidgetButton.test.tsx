import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WidgetButton } from "../WidgetButton";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: vi.fn() })),
}));

describe("WidgetButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders collapsed state by default", () => {
    render(<WidgetButton />);
    expect(screen.getByLabelText("Quick actions")).toBeInTheDocument();
    expect(screen.queryByText("Viết KUDOS")).not.toBeInTheDocument();
    expect(screen.queryByText("Thể lệ")).not.toBeInTheDocument();
  });

  it("clicking collapsed button expands to show action buttons and close button", () => {
    render(<WidgetButton />);
    fireEvent.click(screen.getByLabelText("Quick actions"));

    expect(screen.getByText("Viết KUDOS")).toBeInTheDocument();
    expect(screen.getByText("Thể lệ")).toBeInTheDocument();
    expect(screen.getByLabelText("Close menu")).toBeInTheDocument();
  });

  it("expanded state hides the collapsed pill", () => {
    render(<WidgetButton />);
    fireEvent.click(screen.getByLabelText("Quick actions"));

    expect(screen.queryByLabelText("Quick actions")).not.toBeInTheDocument();
  });

  it("clicking close button returns to collapsed state", () => {
    render(<WidgetButton />);
    fireEvent.click(screen.getByLabelText("Quick actions"));
    fireEvent.click(screen.getByLabelText("Close menu"));

    expect(screen.getByLabelText("Quick actions")).toBeInTheDocument();
    expect(screen.queryByText("Viết KUDOS")).not.toBeInTheDocument();
  });

  it("pressing Escape closes expanded menu", () => {
    render(<WidgetButton />);
    fireEvent.click(screen.getByLabelText("Quick actions"));
    expect(screen.getByText("Viết KUDOS")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("Viết KUDOS")).not.toBeInTheDocument();
  });

  it("calls onWriteKudo when Viết KUDOS is clicked", () => {
    const onWriteKudo = vi.fn();
    render(<WidgetButton onWriteKudo={onWriteKudo} />);
    fireEvent.click(screen.getByLabelText("Quick actions"));
    fireEvent.click(screen.getByText("Viết KUDOS"));

    expect(onWriteKudo).toHaveBeenCalled();
  });

  it("collapses after clicking Viết KUDOS", () => {
    const onWriteKudo = vi.fn();
    render(<WidgetButton onWriteKudo={onWriteKudo} />);
    fireEvent.click(screen.getByLabelText("Quick actions"));
    fireEvent.click(screen.getByText("Viết KUDOS"));

    expect(screen.queryByText("Viết KUDOS")).not.toBeInTheDocument();
  });
});
