import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { FilterDropdown } from "../FilterDropdown";

const options = [
  { id: "1", name: "#Dedicated" },
  { id: "2", name: "#Inspiring" },
  { id: "3", name: "#Creative" },
];

describe("FilterDropdown", () => {
  it("renders label text", () => {
    render(<FilterDropdown label="Hashtag" options={options} onSelect={vi.fn()} />);
    expect(screen.getByText("Hashtag")).toBeInTheDocument();
  });

  it("shows options when clicked", async () => {
    const user = userEvent.setup();
    render(<FilterDropdown label="Hashtag" options={options} onSelect={vi.fn()} />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByText("#Dedicated")).toBeInTheDocument();
    expect(screen.getByText("#Inspiring")).toBeInTheDocument();
  });

  it("calls onSelect when option is clicked", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<FilterDropdown label="Hashtag" options={options} onSelect={onSelect} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByText("#Dedicated"));
    expect(onSelect).toHaveBeenCalledWith("1");
  });

  it("closes dropdown after selection", async () => {
    const user = userEvent.setup();
    render(<FilterDropdown label="Hashtag" options={options} onSelect={vi.fn()} />);
    await user.click(screen.getByRole("button"));
    await user.click(screen.getByText("#Dedicated"));
    expect(screen.queryByText("#Inspiring")).not.toBeInTheDocument();
  });

  it("renders chevron icon", () => {
    const { container } = render(
      <FilterDropdown label="Hashtag" options={options} onSelect={vi.fn()} />
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
