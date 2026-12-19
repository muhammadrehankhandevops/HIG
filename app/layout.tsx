import type { Metadata } from "next";
import { Inter, Montserrat, Playfair_Display, Tinos } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat-sans",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"], // real italic for "The Little Tornado" in the About copy
});

const tinos = Tinos({
  variable: "--font-tinos-serif",
  subsets: ["latin"],
  weight: ["700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter-sans",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  // Base for any relative URL in metadata. Canonicals themselves are absolute and set per page
  // (never here: a layout-level canonical would be inherited by every route).
  metadataBase: new URL(SITE_URL),
  title: "HIG — Look Beyond What You See",
  description:
    "Exploring the unseen connections between science, nature, and the human experience through the writings of Hig.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} ${tinos.variable} ${inter.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
