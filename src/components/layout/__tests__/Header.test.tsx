import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} />;
  },
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...rest
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...rest}>
      {children}
    </a>
  ),
}));

const mockUsePathname = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

import { Header } from "../Header";

describe("Header", () => {
  it("shows 'About SAA 2025' as active when on homepage", () => {
    mockUsePathname.mockReturnValue("/");
    render(<Header />);
    const aboutLink = screen.getByText("About SAA 2025");
    expect(aboutLink.closest("a")).toHaveClass("text-[#FFEA9E]");
  });

  it("shows 'Awards Information' as active when on awards page", () => {
    mockUsePathname.mockReturnValue("/awards-information");
    render(<Header />);
    const awardsLink = screen.getByText("Awards Information");
    expect(awardsLink.closest("a")).toHaveClass("text-[#FFEA9E]");
  });

  it("shows 'Sun* Kudos' as active when on kudos page", () => {
    mockUsePathname.mockReturnValue("/kudos");
    render(<Header />);
    const kudosLink = screen.getByText("Sun* Kudos");
    expect(kudosLink.closest("a")).toHaveClass("text-[#FFEA9E]");
  });

  it("does not mark other links as active on awards page", () => {
    mockUsePathname.mockReturnValue("/awards-information");
    render(<Header />);
    const aboutLink = screen.getByText("About SAA 2025");
    expect(aboutLink.closest("a")).not.toHaveClass("text-[#FFEA9E]");
  });
});
