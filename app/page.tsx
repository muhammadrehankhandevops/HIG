import { Suspense } from "react";
import Author from "@/components/Author";
import { HomeBlog } from "@/components/blog/HomeBlog";
import Collection from "@/components/Collection";
import Connect from "@/components/Connect";
import DesignCanvas from "@/components/DesignCanvas";
import Featured from "@/components/Featured";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import MobileHome from "@/components/mobile/MobileHome";
import Navbar from "@/components/Navbar";
import NoteSection from "@/components/NoteSection";
import ScrollReveal from "@/components/ScrollReveal";
import { canonicalUrl } from "@/lib/seo";

export default function Home() {
  return (
    <>
      {/* Written out by hand (React hoists it into <head>): Next's metadata API emits the root canonical
          without its slash ("https://higwrites.com"), the spec asks for "https://higwrites.com/". Title and
          description still come from app/layout.tsx. Every other page uses metadata.alternates. */}
      <link rel="canonical" href={canonicalUrl("/")} />
      {/* >= 1200px: the scaled 1920px Figma canvas */}
      <main className="desktop-only">
        <DesignCanvas>
          {/* Sections are stacked in the same paint order as the Figma frame. */}
          <Hero />
          <Collection />
          <Author />
          <Navbar />
          <Featured />
          <Suspense fallback={null}>
            <HomeBlog />
          </Suspense>
          {/* Moves down by the height of the blog section once there are posts (globals.css) */}
          <div className="home-tail">
            <Connect />
            <Footer />
          </div>
          <NoteSection />
        </DesignCanvas>
      </main>
      {/* < 1200px: fluid layout */}
      <MobileHome />
      <ScrollReveal />
    </>
  );
}
