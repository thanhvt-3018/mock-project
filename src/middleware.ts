import { createClient } from "@/libs/supabase/middleware";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const { supabase, supabaseResponse } = createClient(request);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Also check for mock auth cookie (development/demo mode)
  const hasMockAuth = request.cookies.get("mock-auth")?.value === "true";
  const isAuthenticated = !!user || hasMockAuth;

  const pathname = request.nextUrl.pathname;
  const isPublicPage = pathname === "/login" || pathname === "/countdown";

  // Authenticated user on /login → redirect to homepage
  if (isAuthenticated && pathname === "/login") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Unauthenticated user on protected route → redirect to /login
  if (!isAuthenticated && !isPublicPage) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|assets/|api/auth/).*)",
  ],
};
