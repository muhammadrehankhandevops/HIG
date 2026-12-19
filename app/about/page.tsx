import type { Metadata } from "next";
import { canonicalFor } from "@/lib/seo";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Hig — HIG",
  description:
    "Hig is a longtime Tallahassee resident, Florida State University alumnus and amateur philosopher-mechanic. Read the questions behind his books.",
  alternates: canonicalFor("/about"),
};

export default function Page() {
  return <AboutPage />;
}
