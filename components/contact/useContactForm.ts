"use client";

import { useState, type FormEvent } from "react";

export type ContactStatus = "idle" | "sending" | "sent" | "error";

/* Shared by the desktop and the mobile contact form: posts to /api/contact. */
export function useContactForm() {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) throw new Error(json?.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const message =
    status === "sending"
      ? "Sending…"
      : status === "sent"
        ? "Thank you. Your message has been sent. Hig will reply by email."
        : status === "error"
          ? error
          : "";

  return {
    status,
    message,
    onSubmit,
    /** Clears the previous result as soon as the visitor edits the form again. */
    onChange: () => {
      if (status === "sent" || status === "error") setStatus("idle");
    },
  };
}
