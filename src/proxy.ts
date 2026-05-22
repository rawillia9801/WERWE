import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const unlockCookieName = "cherolee_visit_unlocked";

const publicPaths = ["/login", "/api/unlock"];

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (publicPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`))) {
    return NextResponse.next();
  }

  if (request.cookies.get(unlockCookieName)?.value === "1") {
    return NextResponse.next();
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/login";
  loginUrl.search = "";
  loginUrl.searchParams.set("next", `${pathname}${search}`);

  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
