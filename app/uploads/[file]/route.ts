import { readFile } from "node:fs/promises";
import path from "node:path";
import { UPLOAD_URL } from "@/lib/blog/content";
import { UPLOADS_DIR } from "@/lib/blog/db";

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

/* Blog images live in DATA_DIR, not in public/: Next only serves public files that existed at build time. */
export async function GET(_request: Request, { params }: RouteContext<"/uploads/[file]">) {
  const { file } = await params;
  const ext = UPLOAD_URL.exec(`/uploads/${file}`)?.[1];
  if (!ext) return new Response("Not found", { status: 404 });
  try {
    const bytes = await readFile(path.join(/* turbopackIgnore: true */ UPLOADS_DIR, file));
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": TYPES[ext],
        // The name is random and never reused, so the bytes behind it never change.
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
