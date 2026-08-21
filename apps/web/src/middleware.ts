import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export async function middleware(req) {
  const token = await getToken({ 
    req, 
    secret: process.env.NEXTAUTH_SECRET 
  });

  const path = req.nextUrl.pathname;

  // Public paths that don't require auth
  const publicPaths = ["/", "/login", "/api/auth"];

  if (publicPaths.some(p => path.startsWith(p))) {
    return NextResponse.next();
  }

  // Protected paths
  const protectedPaths = [
    "/dashboard",
    "/create",
    "/projects",
    "/videos",
    "/templates",
    "/settings",
  ];

  if (protectedPaths.some(p => path.startsWith(p)) && !token) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$).*)",
  ],
};