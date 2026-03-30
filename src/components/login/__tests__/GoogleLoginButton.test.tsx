import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

// Mock next/navigation
const mockReplace = vi.fn();
let mockSearchParams = new URLSearchParams();
vi.mock("next/navigation", () => ({
  useSearchParams: vi.fn(() => mockSearchParams),
  useRouter: vi.fn(() => ({ replace: mockReplace })),
}));

// Mock Supabase client
const mockSignInWithOAuth = vi.fn();
vi.mock("@/libs/supabase/client", () => ({
  createClient: vi.fn(() => ({
    auth: {
      signInWithOAuth: mockSignInWithOAuth,
    },
  })),
}));

import { GoogleLoginButton } from "../GoogleLoginButton";

describe("GoogleLoginButton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSearchParams = new URLSearchParams();
    mockSignInWithOAuth.mockResolvedValue({ error: null });
  });

  it('renders "LOGIN With Google" text', () => {
    render(<GoogleLoginButton />);
    expect(screen.getByText("LOGIN With Google")).toBeInTheDocument();
  });

  it("renders the GoogleIcon", () => {
    const { container } = render(<GoogleLoginButton />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("calls Supabase signInWithOAuth on click", async () => {
    render(<GoogleLoginButton />);
    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(mockSignInWithOAuth).toHaveBeenCalledWith({
        provider: "google",
        options: {
          redirectTo: expect.stringContaining("/api/auth/callback"),
        },
      });
    });
  });

  it("shows loading state while OAuth is in progress", async () => {
    // Make signInWithOAuth hang
    mockSignInWithOAuth.mockReturnValue(new Promise(() => {}));

    render(<GoogleLoginButton />);
    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(screen.getByText("Đang xử lý...")).toBeInTheDocument();
      expect(screen.getByRole("button")).toBeDisabled();
    });
  });

  // US2: Error handling tests
  it("shows error message for auth_callback_failed", () => {
    mockSearchParams = new URLSearchParams("error=auth_callback_failed");
    render(<GoogleLoginButton />);
    expect(
      screen.getByText("Đăng nhập thất bại. Vui lòng thử lại.")
    ).toBeInTheDocument();
  });

  it("shows error message for access_denied", () => {
    mockSearchParams = new URLSearchParams("error=access_denied");
    render(<GoogleLoginButton />);
    expect(screen.getByText("Bạn đã hủy đăng nhập.")).toBeInTheDocument();
  });

  it("shows default error message for unknown error", () => {
    mockSearchParams = new URLSearchParams("error=unknown_error");
    render(<GoogleLoginButton />);
    expect(
      screen.getByText("Có lỗi xảy ra. Vui lòng thử lại.")
    ).toBeInTheDocument();
  });

  it("error region has aria-live for screen readers", () => {
    mockSearchParams = new URLSearchParams("error=auth_callback_failed");
    render(<GoogleLoginButton />);
    const errorEl = screen.getByRole("alert");
    expect(errorEl).toHaveAttribute("aria-live", "polite");
  });

  it("clears error on retry click", async () => {
    mockSearchParams = new URLSearchParams("error=auth_callback_failed");
    render(<GoogleLoginButton />);

    expect(
      screen.getByText("Đăng nhập thất bại. Vui lòng thử lại.")
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button"));

    await waitFor(() => {
      expect(mockReplace).toHaveBeenCalledWith("/login");
    });
  });
});
