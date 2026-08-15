import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const m = pathname.match(/^\/(en|pt|ko|jp)(\/.*)?$/);
  if (m) {
    const url = req.nextUrl.clone();
    url.pathname = m[2] || "/";
    const res = NextResponse.rewrite(url);
    res.cookies.set("sori_lang", m[1], { path: "/" });
    return res;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
