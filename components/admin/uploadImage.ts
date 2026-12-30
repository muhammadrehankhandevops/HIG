const MAX_SIDE = 1920;

/* Photos straight from a phone are 4000px and several MB. They are scaled down in the browser first,
   which keeps pages fast and stays under nginx's default 1 MB upload limit. */
async function shrink(file: File, type: "image/webp" | "image/jpeg"): Promise<Blob> {
  // GIFs may be animated; a canvas would keep only the first frame.
  if (file.type === "image/gif") return file;
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return file; // the server decides whether it is an image at all

  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d")!;
  if (type === "image/jpeg") {
    ctx.fillStyle = "#00111b"; // JPEG has no transparency: use the page colour, not black
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const smaller = await new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.84));
  // Not worth converting, unless a JPEG is wanted and this is a format some apps cannot show.
  const readable = type === "image/jpeg" ? /^image\/(jpeg|png)$/ : /^image\/(jpeg|png|webp)$/;
  const keepOriginal = !smaller || (scale === 1 && file.size <= smaller.size && readable.test(file.type));
  return keepOriginal ? file : smaller;
}

/** Uploads an image and returns its public URL. Throws an Error with a message for the author. */
export async function uploadImage(file: File, type: "image/webp" | "image/jpeg" = "image/webp"): Promise<string> {
  const body = new FormData();
  body.append("file", await shrink(file, type), "image");
  const res = await fetch("/api/admin/upload", { method: "POST", body }).catch(() => null);
  const json = (await res?.json().catch(() => null)) as { url?: string; error?: string } | null;
  if (!res?.ok || !json?.url) {
    throw new Error(json?.error || (res?.status === 413 ? "The image is too large." : "The image could not be uploaded. Please try again."));
  }
  return json.url;
}
