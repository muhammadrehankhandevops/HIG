import Connect from "../Connect";
import DesignCanvas from "../DesignCanvas";
import Footer from "../Footer";
import Navbar from "../Navbar";
import ScrollReveal from "../ScrollReveal";
import { books, type BookSlug } from "@/lib/books";
import BookAbout from "./BookAbout";
import BookCollection from "./BookCollection";
import BookExcerpt from "./BookExcerpt";
import BookHero from "./BookHero";
import BookToc from "./BookToc";
import MobileBookPage from "../mobile/MobileBookPage";

/* One template for all three book pages. Reference frame: 1920 × 6215. */
export default function BookPage({ slug }: { slug: BookSlug }) {
  const book = books[slug];

  return (
    <>
    <main className="desktop-only">
      <DesignCanvas height={6215}>
        <BookHero book={book} />
        <BookAbout book={book} />
        <BookToc book={book} />
        <BookExcerpt book={book} />
        <BookCollection current={slug} />

        <Navbar
          active="Books"
          hrefs={{ Home: "/", About: "/about", Books: "#books", Contact: "/contact" }}
        />

        {/* Contact frame starts at y 5080; Connect's own origin is 78px above it. */}
        <Connect top={5002} />
        <Footer top={5677} hrefs={{ Home: "/", About: "/about", Books: "#books" }} />
      </DesignCanvas>
    </main>
    <MobileBookPage slug={slug} />
    <ScrollReveal />
    </>
  );
}
