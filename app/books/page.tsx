import type { Metadata } from "next";
import CollectionPage from "@/components/collection/CollectionPage";

export const metadata: Metadata = {
  title: "Books by Hig — HIG",
  description:
    "Four books by Hig about the connections between nature, science and everyday life: The Little Tornado, No True Secrets, Beyond the Visible and Beyond the Boundaries.",
};

export default function Page() {
  return <CollectionPage />;
}
