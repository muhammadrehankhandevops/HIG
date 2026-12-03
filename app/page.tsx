import Author from "@/components/Author";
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

export default function Home() {
  return (
    <>
      {/* >= 1200px: the scaled 1920px Figma canvas */}
      <main className="desktop-only">
        <DesignCanvas>
          {/* Sections are stacked in the same paint order as the Figma frame. */}
          <Hero />
          <Collection />
          <Author />
          <Navbar />
          <Featured />
          <Connect />
          <Footer />
          <NoteSection />
        </DesignCanvas>
      </main>
      {/* < 1200px: fluid layout */}
      <MobileHome />
      <ScrollReveal />
    </>
  );
}
