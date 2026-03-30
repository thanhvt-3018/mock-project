import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { LanguageSelector } from "../LanguageSelector";

// Mock document.cookie
let cookieStore: Record<string, string> = {};
Object.defineProperty(document, "cookie", {
  get: () =>
    Object.entries(cookieStore)
      .map(([k, v]) => `${k}=${v}`)
      .join("; "),
  set: (value: string) => {
    const [pair] = value.split(";");
    const [key, val] = pair.split("=");
    cookieStore[key.trim()] = val.trim();
  },
  configurable: true,
});

describe("LanguageSelector", () => {
  beforeEach(() => {
    cookieStore = {};
  });

  it("renders button with current locale text VN by default", () => {
    render(<LanguageSelector />);
    expect(screen.getByText("VN")).toBeInTheDocument();
  });

  it("renders ChevronDownIcon", () => {
    const { container } = render(<LanguageSelector />);
    const svgs = container.querySelectorAll("svg");
    expect(svgs.length).toBeGreaterThanOrEqual(1);
  });

  it("dropdown is closed by default", () => {
    render(<LanguageSelector />);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("clicking button opens dropdown", () => {
    render(<LanguageSelector />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("dropdown shows VN and EN options", () => {
    render(<LanguageSelector />);
    fireEvent.click(screen.getByRole("button"));
    const items = screen.getAllByRole("menuitem");
    expect(items).toHaveLength(2);
    // VN appears in both button and dropdown; EN appears in dropdown
    expect(screen.getAllByText("VN").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("EN")).toBeInTheDocument();
  });

  it("active locale VN has highlighted background", () => {
    render(<LanguageSelector />);
    fireEvent.click(screen.getByRole("button"));
    const items = screen.getAllByRole("menuitem");
    // First item (VN) should have active bg class
    expect(items[0].className).toContain("bg-[rgba(255,234,158,0.15)]");
  });

  it("clicking EN option changes locale and closes dropdown", () => {
    render(<LanguageSelector />);
    fireEvent.click(screen.getByRole("button"));

    const enOption = screen.getAllByRole("menuitem")[1];
    fireEvent.click(enOption);

    // Dropdown should close
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    // Button should now show EN
    expect(screen.getByText("EN")).toBeInTheDocument();
    // Cookie should be set
    expect(cookieStore["NEXT_LOCALE"]).toBe("en");
  });

  it("pressing Escape closes dropdown", () => {
    render(<LanguageSelector />);
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("has aria-expanded attribute on button", () => {
    render(<LanguageSelector />);
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });

  it("has aria-haspopup on button", () => {
    render(<LanguageSelector />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-haspopup", "true");
  });

  it("reads locale from cookie on mount", () => {
    cookieStore["NEXT_LOCALE"] = "en";
    render(<LanguageSelector />);
    expect(screen.getByText("EN")).toBeInTheDocument();
  });
});
