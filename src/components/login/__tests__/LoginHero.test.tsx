import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { LoginHero } from "../LoginHero";

// Mock GoogleLoginButton since it's a client component
vi.mock("../GoogleLoginButton", () => ({
  GoogleLoginButton: () => (
    <button data-testid="google-login-button">LOGIN With Google</button>
  ),
}));

describe("LoginHero", () => {
  it("renders the ROOT FURTHER logo image", () => {
    render(<LoginHero />);
    const logo = screen.getByAltText("ROOT FURTHER");
    expect(logo).toBeInTheDocument();
  });

  it("renders description text line 1", () => {
    render(<LoginHero />);
    expect(
      screen.getByText("Bắt đầu hành trình của bạn cùng SAA 2025.")
    ).toBeInTheDocument();
  });

  it("renders description text line 2", () => {
    render(<LoginHero />);
    expect(
      screen.getByText("Đăng nhập để khám phá!")
    ).toBeInTheDocument();
  });

  it("renders the GoogleLoginButton", () => {
    render(<LoginHero />);
    expect(screen.getByTestId("google-login-button")).toBeInTheDocument();
  });

  it("has the hero section with correct z-index class", () => {
    const { container } = render(<LoginHero />);
    const section = container.firstElementChild as HTMLElement;
    expect(section.className).toContain("z-[4]");
  });
});
