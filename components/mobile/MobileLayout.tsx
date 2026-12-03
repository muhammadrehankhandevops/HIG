import MobileFooter from "./MobileFooter";
import MobileNav, { type NavLabel } from "./MobileNav";

/** Nav + page body + footer for the fluid (< 1200px) layout. */
export default function MobileLayout({
  active,
  children,
  footer = true,
}: {
  active?: NavLabel;
  children: React.ReactNode;
  footer?: boolean;
}) {
  return (
    <div className="mobile-only bg-navy">
      <MobileNav active={active} />
      <main>{children}</main>
      {footer && <MobileFooter />}
    </div>
  );
}
