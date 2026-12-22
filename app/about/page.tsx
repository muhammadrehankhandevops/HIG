import type { Metadata } from "next";
import { canonicalFor } from "@/lib/seo";
import AboutPage from "@/components/about/AboutPage";

export const metadata: Metadata = {
  title: "About Hig — HIG",
  description:
    "Hig is a longtime Tallahassee resident, an alumnus of both Florida State University and Florida A&M University, and an amateur philosopher-mechanic. Read the questions behind his books.",
  alternates: canonicalFor("/about"),
};

export default function Page() {
  return <AboutPage />;
}
