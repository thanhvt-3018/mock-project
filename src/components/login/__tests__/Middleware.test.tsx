import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";

// Mock the Supabase middleware client
const mockGetUser = vi.fn();
vi.mock("@/libs/supabase/middleware", () => ({
  createClient: vi.fn(() => ({
    supabase: {
      auth: {
        getUser: mockGetUser,
      },
    },
    supabaseResponse: {
      headers: new Headers(),
      cookies: { set: vi.fn() },
    },
  })),
}));

import { middleware, config } from "@/middleware";

function makeRequest(pathname: string) {
  return new NextRequest(new URL(pathname, "http://localhost:3000"));
}

describe("Middleware", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("redirects unauthenticated users to /login for protected routes", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null } });

    const response = await middleware(makeRequest("/"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/login");
  });

  it("redirects authenticated users from /login to /", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: "user-1", email: "test@sun-asterisk.com" } },
    });

    const response = await middleware(makeRequest("/login"));
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost:3000/");
  });

  it("allows authenticated users to access protected routes", async () => {
    mockGetUser.mockResolvedValue({
      data: { user: { id: "user-1", email: "test@sun-asterisk.com" } },
    });

    const response = await middleware(makeRequest("/"));
    // Should not redirect — returns the supabaseResponse (passthrough)
    expect(response.status).not.toBe(307);
  });

  it("allows unauthenticated users to access /login", async () => {
    mockGetUser.mockResolvedValue({ data: { user: null } });

    const response = await middleware(makeRequest("/login"));
    // Should not redirect — login is public for unauthenticated
    expect(response.status).not.toBe(307);
  });

  it("has correct matcher config excluding static assets", () => {
    expect(config.matcher).toBeDefined();
    // Matcher should be an array with a pattern that excludes static assets
    const matcherPattern = Array.isArray(config.matcher) ? config.matcher[0] : config.matcher;
    expect(matcherPattern).toContain("_next/static");
    expect(matcherPattern).toContain("_next/image");
    expect(matcherPattern).toContain("favicon.ico");
  });
});
