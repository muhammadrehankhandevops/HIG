import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

/* Blog storage: one SQLite file plus an uploads folder, both inside DATA_DIR.
   In production DATA_DIR is a Docker volume (see docker-compose.yml), so posts survive
   every redeploy. Locally it is ./data, which is git-ignored. */
export const DATA_DIR = process.env.DATA_DIR || path.join(/* turbopackIgnore: true */ process.cwd(), "data");
export const UPLOADS_DIR = path.join(/* turbopackIgnore: true */ DATA_DIR, "uploads");

/* Append new steps at the end; PRAGMA user_version remembers how many have run. */
const MIGRATIONS = [
  `CREATE TABLE posts (
     id INTEGER PRIMARY KEY AUTOINCREMENT,
     slug TEXT NOT NULL UNIQUE,
     title TEXT NOT NULL,
     excerpt TEXT NOT NULL DEFAULT '',
     content TEXT NOT NULL DEFAULT '',
     cover_image TEXT NOT NULL DEFAULT '',
     cover_alt TEXT NOT NULL DEFAULT '',
     category TEXT NOT NULL DEFAULT '',
     tags TEXT NOT NULL DEFAULT '[]',
     meta_title TEXT NOT NULL DEFAULT '',
     meta_description TEXT NOT NULL DEFAULT '',
     reading_minutes INTEGER NOT NULL DEFAULT 1,
     status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
     published_at TEXT,
     created_at TEXT NOT NULL,
     updated_at TEXT NOT NULL
   );
   CREATE INDEX posts_public ON posts (status, published_at DESC);`,
];

function open() {
  mkdirSync(UPLOADS_DIR, { recursive: true });
  const db = new DatabaseSync(path.join(/* turbopackIgnore: true */ DATA_DIR, "blog.db"));
  db.exec("PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;");

  // IMMEDIATE takes the write lock first, so two processes starting together cannot both migrate.
  db.exec("BEGIN IMMEDIATE");
  try {
    const { user_version: done } = db.prepare("PRAGMA user_version").get() as { user_version: number };
    MIGRATIONS.slice(done).forEach((sql) => db.exec(sql));
    db.exec(`PRAGMA user_version = ${Math.max(done, MIGRATIONS.length)}`);
    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
  return db;
}

/* Kept on globalThis so dev hot reloads reuse the connection. Opened on first use, never at import
   time: `next build` loads these modules without a database. */
const store = globalThis as unknown as { higBlogDb?: DatabaseSync };

export function db(): DatabaseSync {
  return (store.higBlogDb ??= open());
}
