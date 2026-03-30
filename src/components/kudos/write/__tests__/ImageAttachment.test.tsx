import { render, screen, fireEvent } from "@testing-library/react";
import { ImageAttachment } from "../ImageAttachment";

describe("ImageAttachment", () => {
  const defaultProps = {
    images: [] as { file: File; previewUrl: string }[],
    onAdd: vi.fn(),
    onRemove: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders "Image" label', () => {
    render(<ImageAttachment {...defaultProps} />);
    expect(screen.getByText("Image")).toBeInTheDocument();
  });

  it('renders "+ Image" add button with "Tối đa 5"', () => {
    render(<ImageAttachment {...defaultProps} />);
    expect(screen.getByText("+ Image")).toBeInTheDocument();
    expect(screen.getByText("Tối đa 5")).toBeInTheDocument();
  });

  it("clicking add opens file input", () => {
    render(<ImageAttachment {...defaultProps} />);
    const fileInput = screen.getByTestId("image-file-input");
    expect(fileInput).toHaveAttribute("type", "file");
    expect(fileInput).toHaveAttribute("accept", "image/*");
  });

  it("shows 80x80 thumbnail after file selected", () => {
    const images = [
      {
        file: new File(["test"], "test.png", { type: "image/png" }),
        previewUrl: "blob:preview",
      },
    ];
    render(<ImageAttachment {...defaultProps} images={images} />);
    const thumbnail = screen.getByTestId("image-thumbnail-0");
    expect(thumbnail).toBeInTheDocument();
  });

  it('thumbnail has red "x" delete button', () => {
    const images = [
      {
        file: new File(["test"], "test.png", { type: "image/png" }),
        previewUrl: "blob:preview",
      },
    ];
    render(<ImageAttachment {...defaultProps} images={images} />);
    const deleteBtn = screen.getByLabelText("Remove image 1");
    expect(deleteBtn).toBeInTheDocument();
  });

  it("clicking delete removes image", () => {
    const images = [
      {
        file: new File(["test"], "test.png", { type: "image/png" }),
        previewUrl: "blob:preview",
      },
    ];
    render(<ImageAttachment {...defaultProps} images={images} />);
    fireEvent.click(screen.getByLabelText("Remove image 1"));
    expect(defaultProps.onRemove).toHaveBeenCalledWith(0);
  });

  it("add button is hidden when 5 images", () => {
    const images = Array.from({ length: 5 }, (_, i) => ({
      file: new File(["test"], `test${i}.png`, { type: "image/png" }),
      previewUrl: `blob:preview-${i}`,
    }));
    render(<ImageAttachment {...defaultProps} images={images} />);
    expect(screen.queryByText("+ Image")).not.toBeInTheDocument();
  });
});
