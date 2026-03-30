import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NicknameField } from "../NicknameField";

describe("NicknameField", () => {
  it('renders label "Nickname ẩn danh" with red asterisk', () => {
    render(<NicknameField value="" onChange={vi.fn()} />);
    expect(screen.getByText("Nickname ẩn danh")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it("renders a text input", () => {
    render(<NicknameField value="" onChange={vi.fn()} />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("calls onChange when typing", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NicknameField value="" onChange={onChange} />);
    await user.type(screen.getByRole("textbox"), "D");
    expect(onChange).toHaveBeenCalled();
  });

  it("shows error state with red border when error prop is set", () => {
    render(
      <NicknameField value="" onChange={vi.fn()} error="Required" />
    );
    const input = screen.getByRole("textbox");
    expect(input.className).toContain("border-[#CF1322]");
  });

  it("displays value prop in input", () => {
    render(<NicknameField value="Doraemon" onChange={vi.fn()} />);
    expect(screen.getByRole("textbox")).toHaveValue("Doraemon");
  });
});
