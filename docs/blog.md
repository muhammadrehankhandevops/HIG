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

## Before the first deploy

1. Create the login. On any machine with this repo: `npm run admin:password`.
2. Add both lines to the `.env` next to `docker-compose.yml` on the server:
   `ADMIN_EMAIL=...` and `ADMIN_PASSWORD_HASH=scrypt:...`
3. Deploy as usual. Without these two values the site works, but nobody can sign in to `/admin`.
4. nginx: the browser shrinks images before uploading, but animated GIFs go up unchanged. Set
   `client_max_body_size 11m;` in the `higwrites.com` server block, or GIFs over 1 MB fail.

To change the password, repeat steps 1 to 3. Every device is signed out.

## Data and backups

Posts (SQLite, `blog.db`) and images (`uploads/`) live in the Docker volume `hig-blog-data`, mounted on
`/app/data`. Deploys do not touch it. `docker compose down -v` **deletes it**.

Backup while the site is running (the project name in front of the volume can differ, see `docker volume ls`):

```
docker exec hig-frontend node -e "new (require('node:sqlite').DatabaseSync)('/app/data/blog.db').exec(\"VACUUM INTO '/app/data/backup.db'\")"
docker cp hig-frontend:/app/data ./hig-blog-backup
docker exec hig-frontend rm /app/data/backup.db
```

`backup.db` is the consistent copy of the database; to restore, put it back as `blog.db` together with `uploads/`.

Locally the same data is in `./data` (git-ignored).

## Editor

- Anything switched on in `components/admin/RichEditor.tsx` must also be allowed in `lib/blog/content.ts`,
  which cleans the HTML on save.
- CKEditor 5 is free under the GPL (2 or later) and shows "Powered by CKEditor". For a site that cannot
  accept the GPL, buy a licence and set `CKEDITOR_LICENSE_KEY` in the same `.env`.
