# Blog go-live guide (DevOps)

The blog is part of the existing site: same container, port, Nginx site and CI/CD workflow. It adds `/blog`,
`/blog/<slug>` and an admin panel at `/admin`.

| Data | Where |
|---|---|
| Posts and their metadata | MongoDB, collection `posts` in the database `MONGODB_DB` |
| Images | Private S3 bucket, under `<S3_PREFIX>/blog/`. The site serves them at `/uploads/<file>` |
| Admin login, all credentials | `/var/www/HIG/.env` on the server |

Nothing is stored in the container or in a Docker volume. If MongoDB or S3 is down or not configured, only the
blog is affected: the rest of the site, and the deploy itself, still work.

- [ ] 1. Prepare MongoDB and S3
- [ ] 2. Add the values to the server's `.env`
- [ ] 3. Check three Nginx settings
- [ ] 4. Merge, which deploys
- [ ] 5. Test the live site
- [ ] 6. Set up backups

This repository is public: never commit credentials or the password hash. Run the server commands as the user
that owns `/var/www/HIG`, and leave no extra files in that folder, because the deploy stops if `git status` is
not clean (`.env` is ignored, so it is safe there).

## 1. Prepare MongoDB and S3

**MongoDB:** create a user with the role `readWrite` on the blog database only, and allow connections from the
droplet's IP. The app creates the collection and its indexes on first use.

**S3:** keep the bucket private; no public access, CORS or CloudFront is needed. Create an IAM user for the site
with only this policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::BUCKET/hig/*"
    }
  ]
}
```

`hig` must match `S3_PREFIX`. The app never lists or deletes files. If the bucket is encrypted with a
customer-managed KMS key, the user also needs `kms:GenerateDataKey` and `kms:Decrypt` on that key.

## 2. Add the values to `.env`

Create the admin password hash. The password (at least 12 characters) comes from the site owner and is visible
while you type it:

```bash
cd /var/www/HIG
git fetch origin main
git show origin/main:scripts/admin-password.mjs > /tmp/admin-password.mjs
docker run --rm -it -v /tmp/admin-password.mjs:/admin-password.mjs:ro node:22-bookworm-slim node /admin-password.mjs
rm /tmp/admin-password.mjs
```

Add these lines to `/var/www/HIG/.env`, next to the existing `MAIL_*` values, without quotes:

```
MONGODB_URI=mongodb+srv://USER:PASSWORD@HOST/?retryWrites=true&w=majority
MONGODB_DB=hig_blog
AWS_REGION=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
S3_BUCKET=
S3_PREFIX=hig
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=scrypt:...
```

| Variable | Note |
|---|---|
| `MONGODB_URI` | URL-encode special characters in the user name and password, for example `@` as `%40` and `$` as `%24`. On a self-hosted server, add `authSource=<database where the user was created>` |
| `MONGODB_DB` | Optional, default `hig_blog`. A database name inside the URI is not used for the posts |
| `S3_PREFIX` | Optional, default `hig`. Do not change it later without moving the files |
| `CKEDITOR_LICENSE_KEY` | Optional. Only if the owner buys a commercial CKEditor licence |

Whenever a value changes after the blog is live, apply it with `docker compose up -d --wait`. A new admin email
or password signs every device out.

## 3. Check Nginx

```bash
sudo nginx -T | grep -nE "server_name|proxy_set_header|client_max_body_size"
```

The HTTPS `server` block for `higwrites.com` needs the marked lines:

```nginx
server {
    server_name higwrites.com;
    # ... existing listen and certificate lines ...

    client_max_body_size 11m;                                          # required for images over 1 MB

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;                                   # required, or login fails with a 500
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;   # required for the login limit per IP
    }
}
```

Eight wrong passwords block an IP for 15 minutes. Without `X-Forwarded-For`, all visitors count as one IP, so a
stranger's attempts can lock the owner out.

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 4. Deploy

Merge the pull request into `main`. The existing workflow deploys it. Then on the server:

```bash
cd /var/www/HIG
git log -1 --oneline
docker compose ps        # hig-frontend: running (healthy)
```

An earlier version of the blog (PR #1) kept its data in a Docker volume. If that version was ever deployed, an
unused volume is left behind. Check that nobody published posts with it before you remove it:

```bash
docker volume ls | grep hig-blog-data
```

## 5. Test the live site

The deploy's health check only opens the home page, so it does not notice wrong MongoDB or S3 values. Run these:

```bash
for p in /blog /blog/no-such-post /sitemap.xml /admin; do
  printf '%-22s' "$p"; curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' "https://higwrites.com$p"
done
```

| URL | Expected | Otherwise |
|---|---|---|
| `/blog` | 200 | |
| `/blog/no-such-post` | 404 | 503: MongoDB cannot be reached |
| `/sitemap.xml` | 200 | 500: MongoDB cannot be reached |
| `/admin` | 307 to `/admin/login` | |

Then in a browser:

1. Sign in at `https://higwrites.com/admin`.
2. Create a post with a cover image, plus a GIF larger than 1 MB in the text (GIFs are uploaded unchanged, so this
   tests the Nginx limit). Save it as a **draft**, so visitors do not see it.
3. Check that both files are in the bucket under `hig/blog/`.
4. On the server, run `docker compose up -d --force-recreate --wait`, then reload the post: text and images must
   still be there. Delete the post. Its images stay in S3, because the app never deletes files.

The home page shows its blog section only after the first post is published.

## 6. Backups

### MongoDB

Use the provider's automatic backups if the plan has them. For your own nightly copy, put the connection string in
a file that only root can read (this keeps the password out of the process list). If `MONGODB_DB` is not `hig_blog`,
change the name in the commands below:

```bash
sudo install -m 600 /dev/null /etc/hig-blog-backup.yml
sudo nano /etc/hig-blog-backup.yml        # one line:  uri: "<the MONGODB_URI value>"
```

```bash
sudo tee /usr/local/bin/hig-blog-backup > /dev/null <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
umask 077
dir=/var/backups/hig-blog
file="posts-$(date +%F-%H%M%S).gz"
mkdir -p "$dir"
docker run --rm -v /etc/hig-blog-backup.yml:/config.yml:ro -v "$dir:/backup" mongo:8 \
  mongodump --config=/config.yml --db=hig_blog --gzip --archive="/backup/$file.part"
mv "$dir/$file.part" "$dir/$file"
find "$dir" -maxdepth 1 -type f -name 'posts-*' -mtime +30 -delete
echo "Saved $dir/$file"
EOF
sudo chmod 755 /usr/local/bin/hig-blog-backup
sudo hig-blog-backup
echo '30 3 * * * root /usr/local/bin/hig-blog-backup > /dev/null 2>&1' | sudo tee /etc/cron.d/hig-blog-backup
```

Copy `/var/backups/hig-blog` to another place as well; it is on the same server as the site.

**Restore.** This replaces all current posts with the ones in the backup. Run a backup first. The user in the
config file needs the `restore` role (on Atlas: Atlas admin), so use an admin connection string for this step, not
the app's:

```bash
docker run --rm -v <admin config file>:/config.yml:ro -v /var/backups/hig-blog:/backup:ro mongo:8 \
  mongorestore --config=/config.yml --nsInclude='hig_blog.*' --drop --gzip --archive=/backup/<file>
```

### Images

Turn on versioning for the bucket, so an overwritten or deleted file can be brought back. The bucket is shared, so
check first what that means for the other projects. For a second copy, run this with an AWS profile that may list
the bucket (the app's key may not):

```bash
aws s3 sync s3://BUCKET/hig/blog/ s3://BACKUP-BUCKET/hig/blog/
```

To restore, run it the other way round. The app never changes or deletes an image, so any MongoDB backup fits the
images that are in the bucket now.

## Rollback

A blog problem does not take the site down, so fix it forward if you can. If the blog must go: revert this pull
request on GitHub, then revert PR #1, and merge both. Reverting only this one brings back the version that used a
Docker volume. Posts and images stay in MongoDB and S3.

If a deploy fails while **building**, the previous version keeps running. If it fails at **start** or at a health
check, the new container is already in place: read the logs, then fix or revert.

## Troubleshooting

Start with `docker compose logs --tail 100 hig-frontend`. The log names the missing variable, or shows the error from
MongoDB or S3.

| Problem | Cause and fix |
|---|---|
| "The blog is not available right now", or 503 on a post | MongoDB cannot be reached: check `MONGODB_URI`, the user's password (URL-encoded?) and the allowed IPs |
| "The image could not be stored" | S3 refused the upload: check the key, region, bucket and the policy's prefix |
| Images are missing, log says `AccessDenied` | No `s3:GetObject` on `<S3_PREFIX>/*`, or the file is not there (S3 gives the same answer for both) |
| "The image is too large" for an image under 10 MB | `client_max_body_size` is missing, step 3 |
| Login ends in a 500 | Nginx does not send `Host`, step 3 |
| Login says "Admin login is not set up yet" | The two `ADMIN_*` values did not reach the container, step 2 |
| "Too many failed attempts" | Wait 15 minutes, or run `docker compose restart` |
| Deploy stops at "PRE-DEPLOYMENT CHECK" | The server is not on `main`, or `git status` shows changed or extra files |
