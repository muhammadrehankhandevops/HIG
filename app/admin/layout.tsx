import type { Metadata } from "next";

// Every admin page reads the session first, so none of them has a static shell.
export const instant = false;

export const metadata: Metadata = {
  title: "Blog admin — HIG",
  description: "",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-navy font-montserrat text-[15px] font-medium leading-[1.6] text-body">{children}</div>;
}
