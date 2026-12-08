import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Site hidden/suspended pending client settlement; remove this middleware to restore.
export function middleware(_request: NextRequest) {
  return new NextResponse(null, {
    status: 404,
    headers: {
      "X-Robots-Tag": "noindex, nofollow, noarchive",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}

export const config = {
  matcher: ["/((?!robots\\.txt).*)"],
};
