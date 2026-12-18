import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { termsAndConditions } from "@/lib/legal";

export const metadata: Metadata = {
  title: termsAndConditions.metaTitle,
  description: termsAndConditions.metaDescription,
  alternates: { canonical: termsAndConditions.canonical },
};

export default function Page() {
  return <LegalPage page={termsAndConditions} />;
}
