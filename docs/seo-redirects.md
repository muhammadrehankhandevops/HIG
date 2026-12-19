# Domain redirects: exact 301, one hop

Preferred origin: `https://higwrites.com` (HTTPS, no `www`, no trailing slash except `/`).
Required matrix (client document `Hig_Writes_Page_Wise_301_Redirects`): for each of the 10 routes,
`http://higwrites.com`, `http://www.higwrites.com` and `https://www.higwrites.com` answer **HTTP 301**
straight to `https://higwrites.com<same path + query>`, which answers **200**.

## What lives where

| Layer | Owns | Status |
|---|---|---|
| **Reverse proxy (nginx)** | The one real redirect mechanism for all three source variants | **Needs to be applied on the server** (below). Not in this repo, not testable locally |
| DNS + certificate | `www` must resolve and have a valid certificate, or HTTPS-www fails before any redirect | Server / DNS |
| Next.js app (`next.config.ts`) | Fallback only: `www.higwrites.com/*` -> apex, `statusCode: 301` | In the repo, tested locally. Never fires while the proxy handles `www` itself |
| Next.js built-ins | `/about/` -> `/about` (308) and nothing else | Unchanged, not one of the 30 source URLs |

Why the app only has the `www` fallback: TLS ends at the proxy, the app only sees plain HTTP on
`127.0.0.1:3000`. It cannot tell HTTP from HTTPS reliably, and guessing from `X-Forwarded-Proto`
would loop if the proxy does not set it. HTTP -> HTTPS therefore stays out of the app.

Why 301 needs `statusCode`: Next.js `permanent: true` answers **308**. `statusCode: 301` is the
documented alternative (use one of the two, never both).

## Production configuration (nginx)

Apply on the DigitalOcean host. Use these three server blocks as the only redirect logic for
the domain (adapt certificate paths). `$request_uri` keeps path and query string, so no
destination is rebuilt by hand and `/` becomes `https://higwrites.com/`.

```nginx
# 1) HTTP, apex and www -> HTTPS apex. One hop for both hosts.
server {
    listen 80;
    listen [::]:80;
    server_name higwrites.com www.higwrites.com;
    return 301 https://higwrites.com$request_uri;
}

# 2) HTTPS www -> HTTPS apex.
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;                       # nginx >= 1.25.1; older: add "http2" to the listen lines
    server_name www.higwrites.com;
    ssl_certificate     /etc/letsencrypt/live/higwrites.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/higwrites.com/privkey.pem;
    return 301 https://higwrites.com$request_uri;
}

# 3) The site.
server {
    listen 443 ssl;
    listen [::]:443 ssl;
    http2 on;
    server_name higwrites.com;
    ssl_certificate     /etc/letsencrypt/live/higwrites.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/higwrites.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;                       # the app's www fallback needs the real Host
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Certificate covering both names: `certbot certonly --nginx -d higwrites.com -d www.higwrites.com`
(or `--expand` an existing one). DNS: `A` / `AAAA` for `higwrites.com` and `www.higwrites.com`.

### Conflicts to remove (these create chains or loops)

- **Existing nginx redirects.** `grep -rn "return 30\|rewrite .*permanent\|redirect" /etc/nginx/`.
  Certbot's `--redirect` adds `if ($host = ...) { return 301 https://$host$request_uri; }` blocks.
  For `www` that gives `http://www` -> `https://www` -> apex: **two hops**. Replace them with block 1.
- **Cloudflare (if the domain is proxied there).** SSL/TLS mode must be **Full (strict)**; "Flexible"
  causes endless redirects against block 1. Turn **Always Use HTTPS** and **Automatic HTTPS
  Rewrites** off, and do not add a second www Redirect Rule: they would redirect before nginx and
  can add a hop, or answer 302/308 instead of 301. Either Cloudflare or nginx owns the redirect,
  not both.
- **Hosting-panel / registrar "domain forwarding"** for www: disable it, DNS plus nginx is enough.
- **Duplicate app rules:** none to remove, `next.config.ts` has just the one 301 fallback.

After editing: `sudo nginx -t && sudo systemctl reload nginx`.

## Verify

Run from any machine after the change (see `docs/seo-redirects-qa.md` for the manual checklist):

```
node scripts/verify-redirects.mjs
```

It checks all 30 source URLs (plus a query-string variant of each = 60 requests), expects status
exactly 301 and `Location` exactly `https://higwrites.com<path><query>` (no intermediate hop), then
the 10 destinations: 200, one canonical equal to the URL, no canonical `Link` header.
Local dry run of the app-level fallback only:

```
npm run build && npx next start -p 3003
node scripts/verify-redirects.mjs --origin http://localhost:3003 --variants http-www,https-www
```

(Locally `http-www` and `https-www` look identical to the app, and the plain-HTTP apex variant can
only be tested against production.)

The two legal pages are `noindex` and not in the sitemap until `LEGAL_PAGES_APPROVED` is set to
true in `lib/seo.ts`; their redirects still must return 301 -> 200, indexing is a separate switch.