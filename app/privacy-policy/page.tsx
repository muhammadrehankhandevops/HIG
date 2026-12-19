import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { privacyPolicy } from "@/lib/legal";
import { canonicalFor, legalRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: privacyPolicy.metaTitle,
  description: privacyPolicy.metaDescription,
  alternates: canonicalFor("/privacy-policy"),
  robots: legalRobots,
};

export default function Page() {
  return <LegalPage page={privacyPolicy} />;
}
