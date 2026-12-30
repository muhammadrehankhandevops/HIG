import LoginForm from "@/components/admin/LoginForm";
import { Logo } from "@/components/mobile/MobileNav";

export default function Page() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center bg-[radial-gradient(60%_70%_at_50%_45%,rgba(24,72,112,0.4),transparent)] px-5 py-12">
      <div className="relative w-full max-w-[440px] rounded-[24px] border border-solid border-heading/45 bg-[rgba(4,26,38,0.96)] p-[clamp(24px,6vw,44px)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
        <Logo />
        <h1 className="mt-5 font-playfair text-[36px] font-medium leading-[1.2] text-heading">Blog admin</h1>
        <p className="mt-1 text-body/80">Sign in to write and manage blog posts.</p>
        <LoginForm />
      </div>
    </main>
  );
}
