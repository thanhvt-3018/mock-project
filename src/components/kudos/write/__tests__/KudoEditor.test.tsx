import { render, screen } from "@testing-library/react";
import { KudoEditor } from "../KudoEditor";

describe("KudoEditor", () => {
  const defaultProps = {
    content: "",
    onChange: vi.fn(),
  };

  it("renders editor area", () => {
    render(<KudoEditor {...defaultProps} />);
    expect(screen.getByTestId("kudo-editor-wrapper")).toBeInTheDocument();
  });

  it("renders toolbar above editor", () => {
    render(<KudoEditor {...defaultProps} />);
    expect(screen.getByTestId("editor-toolbar")).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(<KudoEditor {...defaultProps} />);
    expect(
      screen.getByText(/Bạn có thể "@ \+ tên" để nhắc tới đồng nghiệp khác/i)
    ).toBeInTheDocument();
  });
});
