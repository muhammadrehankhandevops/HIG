import type { Metadata } from "next";
import ContactPage from "@/components/contact/ContactPage";

export const metadata: Metadata = {
  title: "Contact Hig — HIG",
  description:
    "Write to Hig with a question about a book, a thought of your own, or an invitation to a reading or interview.",
};

export default function Page() {
  return <ContactPage />;
}
