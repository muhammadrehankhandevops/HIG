import Connect from "../Connect";
import DesignCanvas from "../DesignCanvas";
import Footer from "../Footer";
import Navbar from "../Navbar";
import ScrollReveal from "../ScrollReveal";
import AboutGuide from "./AboutGuide";
import AboutHero from "./AboutHero";
import AboutQuote from "./AboutQuote";
import AboutStory from "./AboutStory";
import MobileAbout from "../mobile/MobileAbout";

/* "About Hig / Author profile", Figma frame 126:2, 1920 × 5150. */
export default function AboutPage() {
  const hrefs = { Home: "/", About: "/about", Books: "#books", Contact: "/contact" };

  return (
    <>
    <main className="desktop-only">
      <DesignCanvas height={5150}>
        <AboutHero />
        <AboutStory />
        <AboutQuote />
        <AboutGuide />

        <Navbar active="About" hrefs={hrefs} />

        {/* Connect frame starts at y 4015; Connect's own origin is 78px above it. */}
        <Connect
          top={3937}
          body="Has something in Hig’s writing stayed with you? Share a question or an observation of your own."
        />
        <Footer top={4612} hrefs={hrefs} />
      </DesignCanvas>
    </main>
    <MobileAbout />
    <ScrollReveal />
    </>
  );
}
