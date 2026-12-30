# Blog

| Where | What |
|---|---|
| `/` | Latest 3 posts, above "Let's connect". Hidden until the first post is published |
| `/blog` | All posts, 9 per page, with category filter |
| `/blog/<slug>` | One post |
| `/admin` | Post list: search, filter, edit, publish / unpublish, delete |
| `/admin/posts/new` | Editor (CKEditor 5) |

A post is a **draft**, **published**, or **scheduled** (published with a future date: it appears by itself).
Drafts and scheduled posts answer 404 to visitors; the signed-in admin can preview them.

## Storage

Posts are in MongoDB (`lib/blog/db.ts`), images in a private S3 bucket (`lib/blog/images.ts`). The app serves the
images at `/uploads/<file>`. Setup, admin login and backups: see [blog-deploy.md](blog-deploy.md).

When MongoDB cannot be reached, the home page leaves its blog section out, `/blog` says so, and a post answers 503.
`next build` needs neither MongoDB nor S3.

For local work, put the variables from `.env.example` in `.env.local`. Use a separate database and a test prefix,
never the production ones. For a local S3 server such as MinIO, also set `AWS_ENDPOINT_URL_S3=http://127.0.0.1:9000`.

## Editor

- Anything switched on in `components/admin/RichEditor.tsx` must also be allowed in `lib/blog/content.ts`,
  which cleans the HTML on save.
- CKEditor 5 is free under the GPL (2 or later) and shows "Powered by CKEditor". For a site that cannot
  accept the GPL, buy a licence and set `CKEDITOR_LICENSE_KEY` in the server's `.env`.
