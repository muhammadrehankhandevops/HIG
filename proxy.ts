import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/admin/session";
import { isLiveSlug } from "@/lib/blog/posts";

/* Two checks that must happen before a page starts streaming, because after that the status code
   can no longer change (with Cache Components every page response starts with 200):
   - /admin/*: send signed-out visitors to the login page. Each admin page and action checks again.
   - /blog/<slug>: a real 404 for posts that do not exist, are drafts or are scheduled. */
export async function proxy(request: NextRequest) {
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
  if (signedIn) return NextResponse.next();
  try {
    if (await isLiveSlug(pathname.slice("/blog/".length))) return NextResponse.next();
  } catch (err) {
    console.error("Blog post could not be looked up:", err);
    // 503, not 404: search engines keep the page and come back later.
    return new NextResponse("This article is not available right now. Please try again in a few minutes.", {
      status: 503,
      headers: { "Retry-After": "300", "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.rewrite(new URL("/404", request.url));
}

export const config = { matcher: ["/admin", "/admin/:path*", "/blog/:slug"] };
