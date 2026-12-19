#!/usr/bin/env node
/**
 * QA for the 301 redirect matrix: 10 routes x 3 source variants = 30 sources, 10 destinations.
 * Nothing is followed automatically, so a chain would show up as a failure.
 *
 *   node scripts/verify-redirects.mjs                      # production (real DNS / TLS)
 *   node scripts/verify-redirects.mjs --origin http://localhost:3003 --variants http-www,https-www
 *                                                           # local `next start`: Host header is faked,
 *                                                           # only the app-level www fallback exists there
 *
 * Per source: status is exactly 301, Location is exactly the destination (path + query kept),
 * so the redirect is one direct hop. Per destination: status 200, one canonical tag equal to
 * the destination URL (query stripped), no canonical Link header. Exit code 1 on any failure.
 */
import http from "node:http";
import https from "node:https";

const HOST = "higwrites.com";
const ROUTES = [
  "/",
  "/about",
  "/books",
  "/contact",
  "/the-little-tornado",
  "/no-true-secrets",
  "/beyond-the-visible",
  "/beyond-the-boundaries",
  "/privacy-policy",
  "/terms-and-conditions",
];
const VARIANTS = {
  "http-apex": { scheme: "http", host: HOST },
  "http-www": { scheme: "http", host: `www.${HOST}` },
  "https-www": { scheme: "https", host: `www.${HOST}` },
};
const QUERY = "?utm_source=qa&ref=a%20b";

const args = process.argv.slice(2);
const opt = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const origin = opt("origin") ? new URL(opt("origin")) : null;
const variantKeys = (opt("variants") ?? Object.keys(VARIANTS).join(",")).split(",");

function request(scheme, host, path) {
  return new Promise((resolve, reject) => {
    const target = origin
      ? { lib: origin.protocol === "https:" ? https : http, hostname: origin.hostname, port: origin.port }
      : { lib: scheme === "https" ? https : http, hostname: host, port: undefined };
    const req = target.lib.request(
      { hostname: target.hostname, port: target.port, path, method: "GET", headers: { Host: host, "User-Agent": "hig-redirect-qa" }, timeout: 20000 },
      (res) => {
        let body = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body }));
      },
    );
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.end();
  });
}

const dest = (route, query = "") => `https://${HOST}${route}${query}`;
const rows = [];
let failures = 0;
const record = (kind, label, ok, detail) => {
  if (!ok) failures++;
  rows.push({ kind, label, result: ok ? "PASS" : "FAIL", detail });
};

for (const route of ROUTES) {
  for (const key of variantKeys) {
    const v = VARIANTS[key];
    for (const query of ["", QUERY]) {
      const label = `${v.scheme}://${v.host}${route}${query}`;
      try {
        const r = await request(v.scheme, v.host, route + query);
        const want = dest(route, query);
        const ok = r.status === 301 && r.headers.location === want;
        record(query ? "301 +query" : "301", label, ok, `status ${r.status}, location ${r.headers.location ?? "-"}${ok ? "" : `, expected 301 -> ${want}`}`);
      } catch (e) {
        record(query ? "301 +query" : "301", label, false, `error ${e.message}`);
      }
    }
  }
}

for (const route of ROUTES) {
  const label = dest(route);
  try {
    const r = await request("https", HOST, route);
    const tags = [...r.body.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => m[0]);
    const href = tags.length === 1 ? (tags[0].match(/href="([^"]*)"/) ?? [])[1] : undefined;
    const linkHeader = /rel="?canonical/i.test(r.headers.link ?? "");
    const ok = r.status === 200 && tags.length === 1 && href === label && !linkHeader;
    record("200 destination", label, ok, `status ${r.status}, canonical tags ${tags.length}, canonical ${href ?? "-"}${linkHeader ? ", canonical Link header present" : ""}`);
  } catch (e) {
    record("200 destination", label, false, `error ${e.message}`);
  }
}

for (const r of rows) console.log(`${r.result}  [${r.kind}] ${r.label}\n        ${r.detail}`);
console.log(`\n${rows.length - failures}/${rows.length} passed${origin ? ` (local origin ${origin.origin}, variants: ${variantKeys.join(", ")})` : ""}`);
process.exit(failures ? 1 : 0);
