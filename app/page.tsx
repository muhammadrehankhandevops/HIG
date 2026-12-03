import Author from "@/components/Author";
import Collection from "@/components/Collection";
import Connect from "@/components/Connect";
import DesignCanvas from "@/components/DesignCanvas";
import Featured from "@/components/Featured";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import NoteSection from "@/components/NoteSection";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <main>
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
      <ScrollReveal />
    </main>
  );
}
