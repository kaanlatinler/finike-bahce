// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/admin")) {
    const sessionCookie = req.cookies.get("hasat_session")?.value;
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/giris", req.url));
    }

    try {
      const session = JSON.parse(sessionCookie);
      if (session.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", req.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/giris", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};