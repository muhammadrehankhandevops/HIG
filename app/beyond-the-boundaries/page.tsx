import type { Metadata } from "next";
import BookPage from "@/components/book/BookPage";
import { books } from "@/lib/books";
import { canonicalFor } from "@/lib/seo";

const book = books["beyond-the-boundaries"];

export const metadata: Metadata = {
  title: `${book.hero.titleLead} ${book.hero.titleEm} — HIG`,
  description: book.metaDescription,
  alternates: canonicalFor("/beyond-the-boundaries"),
};

export default function Page() {
  return <BookPage slug="beyond-the-boundaries" />;
}
