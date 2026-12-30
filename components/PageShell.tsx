import DesignCanvas from "./DesignCanvas";
import Footer from "./Footer";
import MobileFooter from "./mobile/MobileFooter";
import MobileNav from "./mobile/MobileNav";
import Navbar from "./Navbar";
import ScrollReveal from "./ScrollReveal";

const hrefs = { Home: "/", About: "/about", Books: "/books", Contact: "/contact" };

/* Site navbar + footer around one fluid page (legal pages, blog). The 1920px canvas is only used
   for the navbar and the footer, so long text keeps a readable real size at every width. */
export default function PageShell({ active, children }: { active?: "Blog"; children: React.ReactNode }) {
  return (
    <div className="relative bg-navy">
      <div className="desktop-only absolute inset-x-0 top-0 z-10 [&_.design-canvas]:!bg-transparent">
        <DesignCanvas height={118}>
          <Navbar active={active ?? null} hrefs={hrefs} />
        </DesignCanvas>
      </div>
      <div className="mobile-only">
        <MobileNav active={active} />
      </div>

      <main>{children}</main>

      <div className="desktop-only">
        <DesignCanvas height={570}>
          <Footer top={20} hrefs={hrefs} />
        </DesignCanvas>
      </div>
      <div className="mobile-only">
        <MobileFooter />
      </div>
      <ScrollReveal />
    </div>
  );
}
