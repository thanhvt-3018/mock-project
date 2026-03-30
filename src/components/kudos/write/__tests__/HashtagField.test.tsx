import { render, screen, fireEvent } from "@testing-library/react";
import { HashtagField } from "../HashtagField";

describe("HashtagField", () => {
  const defaultProps = {
    hashtags: [] as string[],
    availableHashtags: ["#Dedicated", "#Inspiring", "#TeamPlayer"],
    onAdd: vi.fn(),
    onRemove: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders label "Hashtag" with red asterisk', () => {
    render(<HashtagField {...defaultProps} />);
    expect(screen.getByText("Hashtag")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument();
  });

  it('renders "+ Hashtag" add button with "Tối đa 5" note', () => {
    render(<HashtagField {...defaultProps} />);
    expect(screen.getByText("+ Hashtag")).toBeInTheDocument();
    expect(screen.getByText("Tối đa 5")).toBeInTheDocument();
  });

  it("clicking add button opens dropdown with available hashtags", () => {
    render(<HashtagField {...defaultProps} />);
    fireEvent.click(screen.getByText("+ Hashtag"));
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Inspiring")).toBeInTheDocument();
  });

  it("selecting hashtag calls onAdd", () => {
    render(<HashtagField {...defaultProps} />);
    fireEvent.click(screen.getByText("+ Hashtag"));
    fireEvent.click(screen.getByText("#Dedicated"));
    expect(defaultProps.onAdd).toHaveBeenCalledWith("#Dedicated");
  });

  it('chip has "x" button to remove', () => {
    render(<HashtagField {...defaultProps} hashtags={["#Dedicated"]} />);
    const removeButton = screen.getByLabelText("Remove #Dedicated");
    fireEvent.click(removeButton);
    expect(defaultProps.onRemove).toHaveBeenCalledWith("#Dedicated");
  });

  it("add button is hidden when 5 hashtags are added", () => {
    render(
      <HashtagField
        {...defaultProps}
        hashtags={["#One", "#Two", "#Three", "#Four", "#Five"]}
      />
    );
    expect(screen.queryByText("+ Hashtag")).not.toBeInTheDocument();
  });

  it("shows error when error prop is set", () => {
    render(<HashtagField {...defaultProps} error="Required" />);
    expect(screen.getByText("Required")).toBeInTheDocument();
  });
});
