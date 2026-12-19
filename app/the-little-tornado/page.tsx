import type { Metadata } from "next";
import BookPage from "@/components/book/BookPage";
import { books } from "@/lib/books";
import { canonicalFor } from "@/lib/seo";

const book = books["the-little-tornado"];

export const metadata: Metadata = {
  title: `${book.hero.titleLead}${book.hero.titleEm} — HIG`,
  description: book.metaDescription,
  alternates: canonicalFor("/the-little-tornado"),
};

export default function Page() {
  return <BookPage slug="the-little-tornado" />;
}
