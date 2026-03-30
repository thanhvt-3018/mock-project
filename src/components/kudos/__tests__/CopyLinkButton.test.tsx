import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { CopyLinkButton } from "../CopyLinkButton";

const mockWriteText = vi.fn().mockResolvedValue(undefined);

describe("CopyLinkButton", () => {
  beforeEach(() => {
    mockWriteText.mockClear();
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: mockWriteText },
      writable: true,
      configurable: true,
    });
  });

  it("renders Copy Link text", () => {
    render(<CopyLinkButton kudoId="k1" />);
    expect(screen.getByText("Copy Link")).toBeInTheDocument();
  });

  it("copies link to clipboard on click", async () => {
    render(<CopyLinkButton kudoId="k1" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => {
      expect(mockWriteText).toHaveBeenCalled();
    });
  });

  it("shows feedback after copying", async () => {
    render(<CopyLinkButton kudoId="k1" />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => {
      expect(screen.getByText("Copied!")).toBeInTheDocument();
    });
  });
});
