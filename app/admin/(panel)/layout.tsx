import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { Logo } from "@/components/mobile/MobileNav";

export const instant = false;

const link = "text-[15px] font-semibold text-cream transition-colors hover:text-heading";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-solid border-heading/25 bg-[rgba(4,26,38,0.96)]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-[clamp(16px,3vw,36px)] py-3">
          <Link href="/admin" aria-label="Blog admin home">
            <Logo />
          </Link>
          <nav className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <Link href="/admin" className={link}>
              All posts
            </Link>
            <a href="/blog" target="_blank" className={link}>
              View blog
            </a>
            <form action={logout}>
              <button type="submit" className={`${link} cursor-pointer`}>
                Sign out
              </button>
            </form>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-[1400px] px-[clamp(16px,3vw,36px)] py-[clamp(24px,4vw,44px)]">{children}</main>
    </>
  );
}
