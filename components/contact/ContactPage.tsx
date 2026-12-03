import DesignCanvas from "../DesignCanvas";
import Footer from "../Footer";
import Navbar from "../Navbar";
import ScrollReveal from "../ScrollReveal";
import ContactHero from "./ContactHero";
import ContactMessage from "./ContactMessage";
import MobileContact from "../mobile/MobileContact";

/* "Contact Hig / Reader enquiries", Figma frame 142:2, 1920 × 2670. */
export default function ContactPage() {
  const hrefs = { Home: "/", About: "/about", Books: "/#books", Contact: "/contact" };

  return (
    <>
    <main className="desktop-only">
      <DesignCanvas height={2670}>
        <ContactHero />
        <ContactMessage />

        <Navbar active="Contact" hrefs={hrefs} />

        {/* Footer box sits at y 900 + 1232 */}
        <Footer top={2132} hrefs={hrefs} />
      </DesignCanvas>
    </main>
    <MobileContact />
    <ScrollReveal />
    </>
  );
}
