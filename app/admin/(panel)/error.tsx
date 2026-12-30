"use client";

import { button } from "@/components/admin/styles";

/** Shown when the posts cannot be read or changed; the reason is in the server log. */
export default function AdminError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className="mx-auto max-w-[560px] py-16 text-center">
      <h1 className="font-playfair text-[32px] font-medium text-heading">The blog posts could not be reached</h1>
      <p className="mb-7 mt-3 text-body/85">
        The database may be offline for a moment. Your last action may not have been carried out.
      </p>
      <button type="button" onClick={() => retry()} className={button.gold}>
        Try again
      </button>
    </div>
  );
}
