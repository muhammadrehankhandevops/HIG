import { features } from "@/lib/collection";
import Connect from "../Connect";
import DesignCanvas from "../DesignCanvas";
import Footer from "../Footer";
import MobileCollection from "../mobile/MobileCollection";
import Navbar from "../Navbar";
import ScrollReveal from "../ScrollReveal";
import CollectionFeature from "./CollectionFeature";
import CollectionHero from "./CollectionHero";

/* Figma "Books / The collection" (136:2), 1920 × 6125. The "Connect with Hig" frame
   starts at y 4990; Connect's own origin is 78px above it. */
export default function CollectionPage() {
  const hrefs = { Home: "/", About: "/about", Books: "/books", Contact: "/contact" };

  return (
    <>
      <main className="desktop-only">
        <DesignCanvas height={6125}>
          <CollectionHero />
          {features.map((f) => (
            <CollectionFeature key={f.slug} f={f} />
          ))}
          <Navbar active="Books" hrefs={hrefs} />
          <Connect top={4912} />
          <Footer top={5587} hrefs={hrefs} />
        </DesignCanvas>
      </main>
      <MobileCollection />
      <ScrollReveal />
    </>
  );
}
