import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Site hidden/suspended pending client settlement; remove this middleware to restore.
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname === "/robots.txt") {
    return NextResponse.next();
  }

  return new NextResponse("Not Found", {
    status: 404,
    headers: {
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export const config = {
  matcher: ["/:path*"],
};
