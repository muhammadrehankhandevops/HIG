import { IMAGE_TYPES, UPLOAD_URL, type ImageExtension } from "@/lib/blog/content";
import { getImage } from "@/lib/blog/images";

const plain = (text: string, status: number) =>
  new Response(text, { status, headers: { "Cache-Control": "no-store", "Content-Type": "text/plain; charset=utf-8" } });

/* Blog images, read from the private S3 bucket. */
export async function GET(_request: Request, { params }: RouteContext<"/uploads/[file]">) {
  const { file } = await params;
  const ext = UPLOAD_URL.exec(`/uploads/${file}`)?.[1] as ImageExtension | undefined;
  if (!ext) return plain("Not found", 404);
  let bytes;
  try {
    bytes = await getImage(file);
  } catch (err) {
    console.error(`Blog image ${file} could not be read from S3:`, err);
    return plain("This image is not available right now.", 502);
  }
  if (!bytes) return plain("Not found", 404);
  return new Response(bytes, {
    headers: {
      "Content-Type": IMAGE_TYPES[ext],
      // The name is random and never reused, so the bytes behind it never change.
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
