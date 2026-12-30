import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/admin/session";
import { isLiveSlug } from "@/lib/blog/posts";

/* Two checks that must happen before a page starts streaming, because after that the status code
   can no longer change (with Cache Components every page response starts with 200):
   - /admin/*: send signed-out visitors to the login page. Each admin page and action checks again.
   - /blog/<slug>: a real 404 for posts that do not exist, are drafts or are scheduled. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const signedIn = verifyToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/admin")) {
    // Server actions (POST) answer for themselves: a redirect here would lose an unsaved post.
    if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();
    const onLogin = pathname === "/admin/login";
    if (signedIn === onLogin) {
      return NextResponse.redirect(new URL(signedIn ? "/admin" : "/admin/login", request.url));
    }
    return NextResponse.next();
  }

  // The admin may preview drafts.
  if (!signedIn && !isLiveSlug(pathname.slice("/blog/".length))) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*", "/blog/:slug"] };
