"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { button, field, hint, label } from "./styles";
import { uploadImage } from "./uploadImage";

export default function CoverField({
  image,
  alt,
  onImage,
  onAlt,
  className,
  titleClassName,
}: {
  image: string;
  alt: string;
  onImage: (url: string) => void;
  onAlt: (alt: string) => void;
  className: string;
  titleClassName: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  async function choose(file: File | undefined) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      // JPEG, because some apps cannot show other formats in link previews.
      onImage(await uploadImage(file, "image/jpeg"));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div className={className}>
      <h2 className={titleClassName}>Cover image</h2>
      {image && (
        <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-solid border-heading/30">
          <Image src={image} alt="" fill sizes="310px" className="object-cover" />
        </div>
      )}
      <input ref={input} id="post-coverImage" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" aria-label="Choose a cover image" onChange={(e) => choose(e.target.files?.[0])} className="sr-only" tabIndex={-1} />
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" disabled={uploading} onClick={() => input.current?.click()} className={button.outline}>
          {uploading ? "Uploading…" : image ? "Replace" : "Upload image"}
        </button>
        {image && (
          <button type="button" disabled={uploading} onClick={() => onImage("")} className={button.danger}>
            Remove
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-3 text-[14px] font-semibold text-[#ffb3a5]">
          {error}
        </p>
      )}
      <p className={hint}>Shown on the cards, on top of the post and when the link is shared. Wide images work best (1600 × 900).</p>
      {image && (
        <div className="mt-4">
          <label htmlFor="post-coverAlt" className={label}>
            Image description
          </label>
          <input id="post-coverAlt" type="text" maxLength={200} value={alt} onChange={(e) => onAlt(e.target.value)} placeholder="A river delta seen from above" className={`${field} h-[44px]`} />
          <p className={hint}>Read aloud to people who cannot see the image.</p>
        </div>
      )}
    </div>
  );
}
