import { randomBytes } from "node:crypto";
import { getSession } from "@/lib/admin/auth";
import { IMAGE_TYPES, type ImageExtension } from "@/lib/blog/content";
import { putImage } from "@/lib/blog/images";

const MAX_BYTES = 10 * 1024 * 1024;

/** The real type from the file's first bytes; its name and declared type prove nothing. SVG is refused: it can run scripts. */
function imageExtension(b: Buffer): ImageExtension | null {
  const ascii = (from: number, to: number) => b.toString("latin1", from, to);
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (ascii(0, 8) === "\x89PNG\r\n\x1a\n") return "png";
  if (/^GIF8[79]a$/.test(ascii(0, 6))) return "gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (ascii(4, 8) === "ftyp" && /^avi[fs]$/.test(ascii(8, 12))) return "avif";
  return null;
}

const bad = (error: string, status = 400) => Response.json({ error }, { status });

/* Images for the blog editor (cover + inside the post). Served by app/uploads/[file]. */
export async function POST(request: Request) {
  if (!(await getSession())) return bad("Your session has expired. Please sign in again.", 401);
  if (Number(request.headers.get("content-length")) > MAX_BYTES + 10_000) return bad("The image is larger than 10 MB.", 413);

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return bad("Invalid upload.");
  }
  if (!(file instanceof File) || file.size === 0) return bad("Choose an image first.");
  if (file.size > MAX_BYTES) return bad("The image is larger than 10 MB.", 413);

  const bytes = Buffer.from(await file.arrayBuffer());
  const ext = imageExtension(bytes);
  if (!ext) return bad("Please use a JPG, PNG, WebP, GIF or AVIF image.", 415);

  const name = `${randomBytes(16).toString("hex")}.${ext}`;
  try {
    await putImage(name, bytes, IMAGE_TYPES[ext]);
  } catch (err) {
    console.error("Blog image could not be stored in S3:", err);
    return bad("The image could not be stored. Please try again.", 502);
  }
  return Response.json({ url: `/uploads/${name}` });
}
