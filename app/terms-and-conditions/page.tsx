import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { termsAndConditions } from "@/lib/legal";
import { canonicalFor, legalRobots } from "@/lib/seo";

export const metadata: Metadata = {
  title: termsAndConditions.metaTitle,
  description: termsAndConditions.metaDescription,
  alternates: canonicalFor("/terms-and-conditions"),
  robots: legalRobots,
};

export default function Page() {
  return <LegalPage page={termsAndConditions} />;
}
