import { render, screen } from "@testing-library/react";
import { EditorToolbar } from "../EditorToolbar";

describe("EditorToolbar", () => {
  it("renders 6 toolbar buttons", () => {
    render(<EditorToolbar editor={null} />);
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(6);
  });

  it('renders "Tiêu chuẩn cộng đồng" link', () => {
    render(<EditorToolbar editor={null} />);
    expect(screen.getByText("Tiêu chuẩn cộng đồng")).toBeInTheDocument();
  });

  it("renders bold, italic, strikethrough, list, link, and quote buttons", () => {
    render(<EditorToolbar editor={null} />);
    expect(screen.getByLabelText("Bold")).toBeInTheDocument();
    expect(screen.getByLabelText("Italic")).toBeInTheDocument();
    expect(screen.getByLabelText("Strikethrough")).toBeInTheDocument();
    expect(screen.getByLabelText("Ordered List")).toBeInTheDocument();
    expect(screen.getByLabelText("Link")).toBeInTheDocument();
    expect(screen.getByLabelText("Blockquote")).toBeInTheDocument();
  });
});
