import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // FALLBACK ONLY. The real redirects (HTTP / www / HTTPS-www -> https://higwrites.com, all 301)
  // belong to the reverse proxy: see docs/seo-redirects.md. This rule only fires if a www request
  // ever reaches the app with its original Host header. It uses statusCode 301 because
  // `permanent: true` would answer 308. HTTP -> HTTPS is deliberately NOT detected here (TLS ends
  // at the proxy, a wrong guess would loop). Trailing-slash redirects (/about/ -> /about) are
  // Next.js built-ins and stay 308; they are not part of the required source URLs.
  async redirects() {
    return [
      // Root first, with an explicit "/" so the Location header is "https://higwrites.com/".
      {
        source: "/",
        has: [{ type: "host", value: "www.higwrites.com" }],
        destination: "https://higwrites.com/",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.higwrites.com" }],
        destination: "https://higwrites.com/:path*",
        statusCode: 301,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
