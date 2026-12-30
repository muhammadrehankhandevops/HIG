import { getLatestPosts } from "@/lib/blog/public";
import GoldButton from "../GoldButton";
import MButton from "../mobile/MButton";
import BlogCard from "./BlogCard";

const LATEST = 3;

/* Home page blog section, between "Featured book" and "Let's connect". Until the first post is
   published it renders nothing and the page looks as it did without a blog. */

/** Desktop canvas version. `.home-blog` makes the canvas taller and moves everything below it down (globals.css). */
export async function HomeBlog() {
  const posts = await getLatestPosts(LATEST);
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="home-blog absolute left-[196px] top-[5660px] z-[7] w-[1528px]">
      <div className="pointer-events-none absolute left-[-196px] top-[60px] h-[760px] w-[1920px] bg-[radial-gradient(50%_60%_at_50%_50%,rgba(24,72,112,0.34),transparent)]" />
      <div className="relative h-[164px]">
        <p data-reveal="up" className="font-montserrat text-[25px] font-semibold uppercase leading-[37px] gold-text w-fit">
          From the Blog
        </p>
        <h2 data-reveal="up" data-delay="1" className="mt-[4px] font-playfair text-[70px] font-semibold leading-[84px] text-heading">
          Latest <span className="italic">Reflections</span>
        </h2>
        <GoldButton label="View all blogs" width={264} icon="arrow" href="/blog" reveal="zoom" delay={2} className="right-0 top-[52px]" />
      </div>
      <div className="relative grid h-[640px] grid-cols-3 gap-[38px]">
        {posts.map((post, i) => (
          <BlogCard key={post.id} post={post} delay={i + 1} sizes="484px" />
        ))}
      </div>
    </section>
  );
}

/** Fluid version (< 1200px). */
export async function MobileHomeBlog() {
  const posts = await getLatestPosts(LATEST);
  if (posts.length === 0) return null;

  return (
    <section id="m-blog" className="relative overflow-hidden bg-navy px-[clamp(20px,5.5vw,56px)] py-[clamp(56px,11vw,110px)]">
      <div className="pointer-events-none absolute inset-x-0 top-1/4 h-[420px] bg-[radial-gradient(70%_60%_at_50%_50%,rgba(24,72,112,0.38),transparent)]" />
      <div className="relative mx-auto max-w-[1100px]">
        <p data-reveal="up" className="w-fit font-montserrat text-[clamp(15px,4vw,22px)] font-semibold uppercase gold-text">
          From the Blog
        </p>
        <h2 data-reveal="up" data-delay="1" className="mt-1 font-playfair text-[clamp(34px,9.5vw,64px)] font-semibold leading-[1.1] text-heading">
          Latest <span className="italic">Reflections</span>
        </h2>
        {/* Two columns would leave the third card alone in its row, so it waits for three. */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>:nth-child(3)]:hidden">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 92vw" />
          ))}
        </div>
        <div data-reveal="zoom" className="mt-9 flex justify-center">
          <MButton label="View all blogs" href="/blog" />
        </div>
      </div>
    </section>
  );
}
