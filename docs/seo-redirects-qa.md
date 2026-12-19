# Production redirect QA checklist (pending: run after the proxy change)

Status: **not run in production**. Local results are in the implementation report.
Preferred destination origin: `https://higwrites.com`. Automated equivalent: `node scripts/verify-redirects.mjs`.

For every source row, all of these must hold (tick the last column only when all are true):

1. Status is **exactly 301** (not 302, 307, 308).
2. `Location` equals the destination column exactly (one hop, no intermediate URL).
3. Query test: repeat with `?utm_source=qa&ref=a%20b` appended to source and destination; `Location` keeps it.
4. Following the `Location` returns 200 straight away (no second redirect).

Command per row: `curl -sI "<source>" | grep -iE "^HTTP|^location"` (never use `-L` for the 301 check).

Per destination (10 rows below): status 200; page source has exactly one
`<link rel="canonical" href="<destination>">`; no `Link: ...rel="canonical"` response header;
URL matches the sitemap (the two legal pages excluded from the sitemap until approval, and `noindex`).
## 30 source URLs (all must return 301)

| # | Page | Source URL | Expected 301 `Location` | Result |
|---|---|---|---|---|
| 1 | Homepage | `http://higwrites.com/` | `https://higwrites.com/` | [ ] |
| 2 | Homepage | `http://www.higwrites.com/` | `https://higwrites.com/` | [ ] |
| 3 | Homepage | `https://www.higwrites.com/` | `https://higwrites.com/` | [ ] |
| 4 | About | `http://higwrites.com/about` | `https://higwrites.com/about` | [ ] |
| 5 | About | `http://www.higwrites.com/about` | `https://higwrites.com/about` | [ ] |
| 6 | About | `https://www.higwrites.com/about` | `https://higwrites.com/about` | [ ] |
| 7 | Books | `http://higwrites.com/books` | `https://higwrites.com/books` | [ ] |
| 8 | Books | `http://www.higwrites.com/books` | `https://higwrites.com/books` | [ ] |
| 9 | Books | `https://www.higwrites.com/books` | `https://higwrites.com/books` | [ ] |
| 10 | Contact | `http://higwrites.com/contact` | `https://higwrites.com/contact` | [ ] |
| 11 | Contact | `http://www.higwrites.com/contact` | `https://higwrites.com/contact` | [ ] |
| 12 | Contact | `https://www.higwrites.com/contact` | `https://higwrites.com/contact` | [ ] |
| 13 | The Little Tornado | `http://higwrites.com/the-little-tornado` | `https://higwrites.com/the-little-tornado` | [ ] |
| 14 | The Little Tornado | `http://www.higwrites.com/the-little-tornado` | `https://higwrites.com/the-little-tornado` | [ ] |
| 15 | The Little Tornado | `https://www.higwrites.com/the-little-tornado` | `https://higwrites.com/the-little-tornado` | [ ] |
| 16 | No True Secrets | `http://higwrites.com/no-true-secrets` | `https://higwrites.com/no-true-secrets` | [ ] |
| 17 | No True Secrets | `http://www.higwrites.com/no-true-secrets` | `https://higwrites.com/no-true-secrets` | [ ] |
| 18 | No True Secrets | `https://www.higwrites.com/no-true-secrets` | `https://higwrites.com/no-true-secrets` | [ ] |
| 19 | Beyond the Visible | `http://higwrites.com/beyond-the-visible` | `https://higwrites.com/beyond-the-visible` | [ ] |
| 20 | Beyond the Visible | `http://www.higwrites.com/beyond-the-visible` | `https://higwrites.com/beyond-the-visible` | [ ] |
| 21 | Beyond the Visible | `https://www.higwrites.com/beyond-the-visible` | `https://higwrites.com/beyond-the-visible` | [ ] |
| 22 | Beyond the Boundaries | `http://higwrites.com/beyond-the-boundaries` | `https://higwrites.com/beyond-the-boundaries` | [ ] |
| 23 | Beyond the Boundaries | `http://www.higwrites.com/beyond-the-boundaries` | `https://higwrites.com/beyond-the-boundaries` | [ ] |
| 24 | Beyond the Boundaries | `https://www.higwrites.com/beyond-the-boundaries` | `https://higwrites.com/beyond-the-boundaries` | [ ] |
| 25 | Privacy Policy | `http://higwrites.com/privacy-policy` | `https://higwrites.com/privacy-policy` | [ ] |
| 26 | Privacy Policy | `http://www.higwrites.com/privacy-policy` | `https://higwrites.com/privacy-policy` | [ ] |
| 27 | Privacy Policy | `https://www.higwrites.com/privacy-policy` | `https://higwrites.com/privacy-policy` | [ ] |
| 28 | Terms & Conditions | `http://higwrites.com/terms-and-conditions` | `https://higwrites.com/terms-and-conditions` | [ ] |
| 29 | Terms & Conditions | `http://www.higwrites.com/terms-and-conditions` | `https://higwrites.com/terms-and-conditions` | [ ] |
| 30 | Terms & Conditions | `https://www.higwrites.com/terms-and-conditions` | `https://higwrites.com/terms-and-conditions` | [ ] |

## 10 destination URLs (all must return 200)

| # | Page | Destination URL | 200 | 1 canonical = URL | No canonical header | Sitemap / indexing | Result |
|---|---|---|---|---|---|---|---|
| 1 | Homepage | `https://higwrites.com/` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 2 | About | `https://higwrites.com/about` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 3 | Books | `https://higwrites.com/books` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 4 | Contact | `https://higwrites.com/contact` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 5 | The Little Tornado | `https://higwrites.com/the-little-tornado` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 6 | No True Secrets | `https://higwrites.com/no-true-secrets` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 7 | Beyond the Visible | `https://higwrites.com/beyond-the-visible` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 8 | Beyond the Boundaries | `https://higwrites.com/beyond-the-boundaries` | [ ] | [ ] | [ ] | listed, indexable | [ ] |
| 9 | Privacy Policy | `https://higwrites.com/privacy-policy` | [ ] | [ ] | [ ] | not listed, noindex (until approval) | [ ] |
| 10 | Terms & Conditions | `https://higwrites.com/terms-and-conditions` | [ ] | [ ] | [ ] | not listed, noindex (until approval) | [ ] |

## Also confirm

- `https://higwrites.com/about/` answers a redirect to `/about` (Next.js built-in, 308; informational, not one of the 30 required sources).
- No inner page redirects to the homepage; no redirect loop (`curl -sIL --max-redirs 3` ends at a 200 on the destination).
- `curl -sI http://higwrites.com/nope` is a 301 to `https://higwrites.com/nope`, which is a 404 (no catch-all to `/`).
