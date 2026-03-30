import { describe, it, expect, vi } from "vitest";
import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddLinkDialog } from "../AddLinkDialog";

const defaultProps = {
  isOpen: true,
  onSave: vi.fn(),
  onCancel: vi.fn(),
};

function renderDialog(overrides = {}) {
  const props = { ...defaultProps, ...overrides };
  return render(<AddLinkDialog {...props} />);
}

// US1: Add a Valid Link
describe("US1: Add a Valid Link", () => {
  it("T016: renders all dialog elements", () => {
    renderDialog();

    expect(screen.getByText("Thêm đường dẫn")).toBeInTheDocument();
    expect(screen.getByLabelText("Nội dung")).toBeInTheDocument();
    expect(screen.getByLabelText("URL")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Hủy/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Lưu/i })).toBeInTheDocument();
  });

  it("T015: calls onSave with correct data when form is valid", async () => {
    const onSave = vi.fn();
    const user = userEvent.setup();
    renderDialog({ onSave });

    await user.type(screen.getByLabelText("Nội dung"), "Click here");
    await user.type(screen.getByLabelText("URL"), "https://example.com");
    await user.click(screen.getByRole("button", { name: /Lưu/i }));

    expect(onSave).toHaveBeenCalledWith({
      text: "Click here",
      url: "https://example.com",
    });
  });

  it("does not render when isOpen is false", () => {
    renderDialog({ isOpen: false });
    expect(screen.queryByText("Thêm đường dẫn")).not.toBeInTheDocument();
  });
});

// US2: Validation Feedback
describe("US2: Validation Feedback", () => {
  it("T020: shows required errors when submitting empty fields", async () => {
    const user = userEvent.setup();
    renderDialog();

    // Trigger blur on both fields to show errors
    await user.click(screen.getByLabelText("Nội dung"));
    await user.tab();
    await user.click(screen.getByLabelText("URL"));
    await user.tab();

    const errors = screen.getAllByText("This field is required.");
    expect(errors).toHaveLength(2);
  });

  it("T021: shows error for whitespace-only text", async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText("Nội dung"), "   ");
    await user.tab();

    expect(
      screen.getByText("Please enter valid text content.")
    ).toBeInTheDocument();
  });

  it("T022: shows error for invalid URL format", async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText("URL"), "not-a-url");
    await user.tab();

    expect(
      screen.getByText(
        "Please enter a valid URL (e.g. https://example.com)."
      )
    ).toBeInTheDocument();
  });

  it("T023: shows error for text exceeding 100 characters", async () => {
    const user = userEvent.setup();
    renderDialog();

    const textInput = screen.getByLabelText("Nội dung");
    await user.click(textInput);
    await user.paste("a".repeat(101));
    await user.tab();

    expect(
      screen.getByText("Text must not exceed 100 characters.")
    ).toBeInTheDocument();
  });

  it("T024: shows error for URL shorter than 5 characters", async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText("URL"), "http");
    await user.tab();

    expect(
      screen.getByText("URL must be at least 5 characters.")
    ).toBeInTheDocument();
  });

  it("T025: shows error for URL exceeding 2048 characters", async () => {
    const user = userEvent.setup();
    renderDialog();

    const longUrl = "https://example.com/" + "a".repeat(2029);
    const urlInput = screen.getByLabelText("URL");
    await user.click(urlInput);
    // Use paste instead of type for long strings (performance)
    await user.paste(longUrl);
    await user.tab();

    expect(
      screen.getByText("URL must not exceed 2048 characters.")
    ).toBeInTheDocument();
  });
});

// US3: Cancel Without Saving
describe("US3: Cancel Without Saving", () => {
  it("T027: calls onCancel and not onSave when Cancel is clicked", async () => {
    const onSave = vi.fn();
    const onCancel = vi.fn();
    const user = userEvent.setup();
    renderDialog({ onSave, onCancel });

    await user.type(screen.getByLabelText("Nội dung"), "Some text");
    await user.type(screen.getByLabelText("URL"), "https://example.com");
    await user.click(screen.getByRole("button", { name: /Hủy/i }));

    expect(onCancel).toHaveBeenCalled();
    expect(onSave).not.toHaveBeenCalled();
  });
});

// US4: Save Button State Management
describe("US4: Save Button State Management", () => {
  it("T030: Save button is disabled when fields are empty", () => {
    renderDialog();
    expect(screen.getByRole("button", { name: /Lưu/i })).toBeDisabled();
  });

  it("T031: Save button is enabled when both fields are valid", async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText("Nội dung"), "Click here");
    await user.type(screen.getByLabelText("URL"), "https://example.com");

    expect(screen.getByRole("button", { name: /Lưu/i })).toBeEnabled();
  });

  it("T032: Save button becomes disabled again when text is cleared", async () => {
    const user = userEvent.setup();
    renderDialog();

    await user.type(screen.getByLabelText("Nội dung"), "Click here");
    await user.type(screen.getByLabelText("URL"), "https://example.com");
    expect(screen.getByRole("button", { name: /Lưu/i })).toBeEnabled();

    await user.clear(screen.getByLabelText("Nội dung"));
    expect(screen.getByRole("button", { name: /Lưu/i })).toBeDisabled();
  });

  it("T033: shows loading state during async submission", async () => {
    let resolvePromise: () => void;
    const onSave = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolvePromise = resolve;
        })
    );
    const user = userEvent.setup();
    renderDialog({ onSave });

    await user.type(screen.getByLabelText("Nội dung"), "Click here");
    await user.type(screen.getByLabelText("URL"), "https://example.com");
    await user.click(screen.getByRole("button", { name: /Lưu/i }));

    // Button should show loading spinner (no "Lưu" text)
    expect(screen.queryByText("Lưu")).not.toBeInTheDocument();

    // Resolve the promise
    await act(async () => {
      resolvePromise!();
    });
  });
});
