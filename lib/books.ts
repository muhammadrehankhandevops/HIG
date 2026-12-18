/* Content + per-book layout values for the four book pages, copied from the
   Figma frames "No True Secrets / Book detail" (109:38), "Beyond the Visible /
   Book detail" (113:2), "The Little Tornado / Book detail" (113:257) and
   "Beyond the Boundaries / Book detail" (298:42). All four share one template;
   only the values below differ. */

export type BookSlug = "no-true-secrets" | "beyond-the-visible" | "the-little-tornado" | "beyond-the-boundaries";

export type TocRow = { label: string; title: string; page?: string };

export type BookData = {
  slug: BookSlug;
  href: string;
  name: string;
  /** Short line under the title in the "Collection" captions. */
  tagline: string;
  /** Exact title / subtitle of the "Details" captions under the collection art. */
  caption: { title: string; sub: string };
  metaDescription: string;

  hero: {
    image: string;
    alt: string;
    /** "mock": `image` is only the stone ledge and the book is drawn by <BookMock>. */
    art?: "image" | "mock";
    eyebrow?: string;
    eyebrowSize?: number;
    eyebrowTop: number;
    titleTop: number;
    titleSize: number;
    titleLead: string;
    titleEm: string;
    /** Break the title after the lead (two lines) and the line height to use. */
    titleBreak?: boolean;
    titleLine?: number;
    subtitleTop: number;
    subtitleSize: number;
    subtitleLine?: number;
    subtitleCapitalize: boolean;
    subtitle: [string, string?];
    subtitleEm?: boolean; // 2nd line italic gold (No True Secrets only)
    paraTop: number;
    paraWidth: number;
    /** The blurb is capitalised on the first three pages only. */
    paraPlain?: boolean;
    para: string;
    buttonsTop: number;
  };

  about: {
    /** No text-transform on the copy (Beyond the Boundaries). */
    plain?: boolean;
    image: string;
    alt: string;
    kicker: string;
    bigSize: number;
    bigLead: string;
    bigEm: string;
    insideText: string;
    insideWidth: number;
    coreText: string;
    coreWidth: number;
  };

  toc: {
    image: string;
    alt: string;
    eyebrowTop: number;
    titleTop: number;
    title: string;
    /** "chapters": tall rows with page numbers. "essays": two short volumes. */
    variant: "chapters" | "essays";
    rowTitleSize: number;
    pageHeaderTop?: number;
    rows: (TocRow & { top: number })[];
    volumes?: { top: number; label: string }[];
  };

  excerpt: {
    eyebrow: string;
    eyebrowLeft: number;
    title: string;
    titleLeft: number;
    quoteTop: number;
    quoteSize: number;
    quoteLine: number;
    quoteWidth: number;
    quote: string;
    bodyTop: number;
    bodyWidth: number;
    body: string;
    sourceLeft: number;
    source: string;
    sourcePlain?: boolean;
  };
};

const chapterRows = (rows: TocRow[], first: number, pitch: number) =>
  rows.map((r, i) => ({ ...r, top: first + i * pitch }));

export const books: Record<BookSlug, BookData> = {
  "no-true-secrets": {
    slug: "no-true-secrets",
    href: "/no-true-secrets",
    name: "No True Secrets",
    tagline: "By Hig",
    caption: { title: "No True Secrets", sub: "By Hig" },
    metaDescription:
      "In No True Secrets, Hig follows the fading of a sound, the curve of a sphere and the turn of a wheel to explore where we draw the boundaries between things.",
    hero: {
      image: "/images/books/nts-hero.webp",
      alt: "The book No True Secrets, with a brass padlock and key on its cover, standing on a mossy rock under a night sky",
      eyebrowTop: 245,
      titleTop: 307,
      titleSize: 99,
      titleLead: "No True ",
      titleEm: "Secrets",
      subtitleTop: 462,
      subtitleSize: 49,
      subtitleCapitalize: true,
      subtitle: ["Where Does a Sound End", "and Silence Begin?"],
      subtitleEm: true,
      paraTop: 607,
      paraWidth: 635,
      para: "In No True Secrets, Hig follows the fading of a sound, the curve of a sphere and the turn of a wheel to explore where we draw the boundaries between things.",
      buttonsTop: 814,
    },
    about: {
      image: "/images/books/nts-about.webp",
      alt: "An antique brass key resting on an open book",
      kicker: "From the Rim to the Center",
      bigSize: 50,
      bigLead:
        "At the rim of a turning wheel, everything rushes past. Follow a spoke toward the center and the movement slows. ",
      bigEm: "What changes when we look at life from that still point?",
      insideText: "Five short chapters, a prologue and an epilogue by Hig.",
      insideWidth: 405,
      coreText: "Sound, motion and patterns in nature offer a way into questions about unity.",
      coreWidth: 386,
    },
    toc: {
      image: "/images/books/nts-toc.webp",
      alt: "An old wooden cart wheel lit by low golden light",
      eyebrowTop: 141,
      titleTop: 184,
      title: "Explore the Chapters",
      variant: "chapters",
      rowTitleSize: 30,
      pageHeaderTop: 287,
      rows: chapterRows(
        [
          { label: "Prologue", title: "The Nudge", page: "1" },
          { label: "Chapter 01", title: "The Gradient of Attenuation", page: "4" },
          { label: "Chapter 02", title: "Spheres of Unity", page: "8" },
          { label: "Chapter 03", title: "The Center of the Wheel", page: "12" },
          { label: "Chapter 04", title: "Fractals and the Return of Fire", page: "16" },
          { label: "Chapter 05", title: "The Infinitesimal Shift", page: "20" },
          { label: "Epilogue", title: "Unity in the Mud", page: "23" },
        ],
        315,
        85,
      ),
    },
    excerpt: {
      eyebrow: "FROM THE PROLOGUE",
      eyebrowLeft: 813,
      title: "The Nudge",
      titleLeft: 789,
      quoteTop: 270,
      quoteSize: 50,
      quoteLine: 74,
      quoteWidth: 1190,
      quote: "“There are no true secrets in that chain—only the things we don’t know or don’t yet understand.”",
      bodyTop: 466,
      bodyWidth: 990,
      body: "“Nature isn’t locking anything away behind a curtain. Every mechanism, every connection, every layer of reality is sitting right out in the open.”",
      sourceLeft: 814,
      source: "Hig   ·   No True Secrets",
    },
  },

  "beyond-the-visible": {
    slug: "beyond-the-visible",
    href: "/beyond-the-visible",
    name: "Beyond The Visible",
    tagline: "The Color Of The One",
    caption: { title: "Beyond the Visible", sub: "The Color of the One" },
    metaDescription:
      "A whirlpool holds its shape while the water keeps moving. In these essays, Hig asks what that small stretch of river can teach us about change, memory and belonging.",
    hero: {
      image: "/images/books/beyond-hero.webp",
      alt: "The book Beyond the Visible beside a whirlpool of light on dark water",
      eyebrowTop: 290,
      titleTop: 352,
      titleSize: 88,
      titleLead: "Beyond the ",
      titleEm: "Visible",
      subtitleTop: 501,
      subtitleSize: 52,
      subtitleCapitalize: false,
      subtitle: ["The Color of the One"],
      paraTop: 599,
      paraWidth: 640,
      para: "A whirlpool holds its shape while the water keeps moving. In these essays, Hig asks what that small stretch of river can teach us about change, memory and belonging.",
      buttonsTop: 750,
    },
    about: {
      image: "/images/books/beyond-about.webp",
      alt: "A small eddy beside a rock",
      kicker: "The Shape of a Current",
      bigSize: 49,
      bigLead:
        "Watch a whirlpool beside a rock. The water passing through it changes every second, yet you can still point to the same little swirl. ",
      bigEm: "What makes it the same whirlpool?",
      insideText: "Ten essays across two volumes, beginning with the things we notice in ordinary life.",
      insideWidth: 413,
      coreText: "Hig explores how light, time and perspective shape our sense of belonging.",
      coreWidth: 390,
    },
    toc: {
      image: "/images/books/beyond-toc.webp",
      alt: "Light in the forest",
      eyebrowTop: 99,
      titleTop: 143,
      title: "Explore the Essays",
      variant: "essays",
      rowTitleSize: 27,
      rows: [
        ...[
          "Brief Shapes in the Same Current",
          "Standing Still in the Flow",
          "A Gathering of Light",
          "Whirlpools in the Current",
          "Not Nothing, Everything",
        ].map((title, i) => ({ label: `Essay 0${i + 1}`, title, top: 292 + i * 53 })),
        ...[
          "The Texture of the One",
          "The Rainbow of Reflection",
          "The Living Shoreline",
          "The Mirror Across Scales",
          "The Unfolded Chord",
        ].map((title, i) => ({
          label: `Essay ${String(i + 6).padStart(2, "0")}`,
          title,
          top: 615 + i * 53,
        })),
      ],
      volumes: [
        { top: 252, label: "Volume I   ·   Foundations of the Flow" },
        { top: 575, label: "Volume II   ·   Boundaries, Minds, and Scales" },
      ],
    },
    excerpt: {
      eyebrow: "FROM ESSAY FOUR",
      eyebrowLeft: 835,
      title: "Whirlpools in the Current",
      titleLeft: 540.5,
      quoteTop: 252,
      quoteSize: 47,
      quoteLine: 66,
      quoteWidth: 1280,
      quote:
        "“When a whirlpool dissolves, the water does not vanish into nothing—it simply rejoins the river that was holding it all along.”",
      bodyTop: 481,
      bodyWidth: 1060,
      body: "“We are never nothing. For the brief window we hold together as a gathering of light, we get to feel warmth, carry memory, and witness the whole—before gently returning every spark to the same boundless current.”",
      sourceLeft: 793.5,
      source: "Hig   ·   Beyond the Visible",
    },
  },

  "the-little-tornado": {
    slug: "the-little-tornado",
    href: "/the-little-tornado",
    name: "The Little Tornado",
    tagline: "Notes On Scale, Friction, And The Undivided Flow",
    caption: { title: "The Little Tornado", sub: "Notes on Scale, Friction, and the Undivided Flow" },
    metaDescription:
      "At his workbench, Hig notices how a stubborn task can suddenly feel effortless. He follows that change from the tools in his hands to the oak outside his garage.",
    hero: {
      image: "/images/books/tornado-hero.webp",
      alt: "The book The Little Tornado resting on a workbench beside an oak leaf",
      eyebrowTop: 255,
      titleTop: 317,
      titleSize: 88,
      titleLead: "The Little ",
      titleEm: "Tornado",
      subtitleTop: 466,
      subtitleSize: 44,
      subtitleCapitalize: false,
      subtitle: ["Notes on Scale, Friction, and", "the Undivided Flow"],
      paraTop: 629,
      paraWidth: 640,
      para: "At his workbench, Hig notices how a stubborn task can suddenly feel effortless. He follows that change from the tools in his hands to the oak outside his garage.",
      buttonsTop: 780,
    },
    about: {
      image: "/images/books/tornado-about.webp",
      alt: "The workbench and the oak",
      kicker: "At the Workbench",
      bigSize: 49,
      bigLead:
        "Some days, even a familiar task feels heavy. Then the tools move easily in your hands and the noise in your head goes quiet. ",
      bigEm: "What happened in that instant?",
      insideText: "Four chapters, a personal prologue and an epilogue by Hig.",
      insideWidth: 413,
      coreText: "A leaf gathers sunlight. Wood holds it for years. A fire releases it in an evening.",
      coreWidth: 390,
    },
    toc: {
      image: "/images/books/tornado-toc.webp",
      alt: "Sunlight captured in an oak leaf",
      eyebrowTop: 141,
      titleTop: 184,
      title: "Explore the Chapters",
      variant: "chapters",
      rowTitleSize: 29,
      pageHeaderTop: 287,
      rows: chapterRows(
        [
          { label: "Opening", title: "Prologue", page: "v" },
          { label: "Chapter 01", title: "The Sea (The Anchor)", page: "8" },
          { label: "Chapter 02", title: "Photosynthesis (The Capture)", page: "12" },
          { label: "Chapter 03", title: "Fire (The Return)", page: "16" },
          { label: "Chapter 04", title: "The Human Condition (The Vessel)", page: "18" },
          { label: "Epilogue", title: "Supplying the Ineffable", page: "24" },
        ],
        330,
        94,
      ),
    },
    excerpt: {
      eyebrow: "FROM CHAPTER ONE",
      eyebrowLeft: 822,
      title: "The Sea (The Anchor)",
      titleLeft: 623,
      quoteTop: 252,
      quoteSize: 47,
      quoteLine: 66,
      quoteWidth: 1280,
      quote:
        "“But as I work, the resistance occasionally vanishes. The material begins to flow, gliding smoothly with an absolute absence of weight.”",
      bodyTop: 481,
      bodyWidth: 1060,
      body: "“In that exact second, the internal rattle stops. The garage falls perfectly quiet. When I look at the open space between my hands and the tools on the bench, my mind tries to look past the visible world.”",
      sourceLeft: 799.5,
      source: "Hig   ·   The Little Tornado",
    },
  },

  "beyond-the-boundaries": {
    slug: "beyond-the-boundaries",
    href: "/beyond-the-boundaries",
    name: "Beyond the Boundaries",
    tagline: "Reflections on Human Experience, Perception, and the Infinite",
    caption: {
      title: "Beyond the Boundaries",
      sub: "Reflections on Human Experience, Perception, and the Infinite",
    },
    metaDescription:
      "Hig follows light across space, considers how we feel time passing, and asks where language reaches the limits of what we can describe.",
    hero: {
      image: "/images/books/boundaries-hero-env.webp",
      alt: "The book Beyond the Boundaries standing on a stone ledge under a night sky",
      art: "mock",
      eyebrow: "ESSAYS BY HIG  ·  COMPLETE COLLECTION  ·  VOLUME II",
      eyebrowSize: 20,
      eyebrowTop: 212,
      titleTop: 267,
      titleSize: 102,
      titleLead: "Beyond the",
      titleEm: "Boundaries",
      titleBreak: true,
      titleLine: 112,
      subtitleTop: 527,
      subtitleSize: 40,
      subtitleLine: 54,
      subtitleCapitalize: false,
      subtitle: ["Reflections on Human Experience,", "Perception, and the Infinite"],
      paraTop: 673,
      paraWidth: 675,
      paraPlain: true,
      para: "Hig follows light across space, considers how we feel time passing, and asks where language reaches the limits of what we can describe.",
      buttonsTop: 835,
    },
    about: {
      plain: true,
      image: "/images/books/boundaries-about.webp",
      alt: "Reflected light on still water",
      kicker: "Perception and the Infinite",
      bigSize: 49,
      bigLead:
        "We can measure the time it takes light to cross a room. The feeling of a minute passing is harder to describe. ",
      bigEm: "Where does measurement end and experience begin?",
      insideText: "Hig considers light, language, and the way we experience time.",
      insideWidth: 410,
      coreText: "How much of what we perceive can we put into words?",
      coreWidth: 390,
    },
    toc: {
      image: "/images/books/boundaries-toc.webp",
      alt: "A glass cylinder holding a snowy fir above a still lake at sunset",
      eyebrowTop: 177,
      titleTop: 220,
      title: "Explore the Chapters",
      variant: "chapters",
      rowTitleSize: 29,
      rows: chapterRows(
        [
          { label: "Chapter 01", title: "The Texture of the One" },
          { label: "Chapter 02", title: "The Rainbow of Reflection" },
          { label: "Chapter 03", title: "The Living Shoreline" },
          { label: "Chapter 04", title: "The Mirror Across Scales" },
          { label: "Epilogue", title: "The Unfolded Chord" },
        ],
        362,
        100,
      ),
    },
    excerpt: {
      eyebrow: "FROM THE BACK COVER",
      eyebrowLeft: 801.5,
      title: "Beyond the Boundaries",
      titleLeft: 592.5,
      quoteTop: 256,
      quoteSize: 47,
      quoteLine: 66,
      quoteWidth: 1280,
      quote:
        "“In this effort, Hig looks at light’s passage across ‘space’, where language reaches its limits and how humans stay reserved in their thoughts.”",
      bodyTop: 480,
      bodyWidth: 1040,
      body: "The collection also considers Markov blankets in cells, the experience of time passing, and David Bohm’s ideas about perception.",
      sourceLeft: 638.5,
      source: "Essays by Hig   ·   Complete Collection   ·   Volume II",
      sourcePlain: true,
    },
  },
};

/** Amazon product pages used by the "Buy" buttons of the collection. */
export const amazonLinks: Record<BookSlug, string> = {
  "the-little-tornado": "https://www.amazon.com/dp/B0HTK7TS2Z",
  "no-true-secrets": "https://www.amazon.com/dp/B0HV2YKKLS",
  "beyond-the-visible": "https://www.amazon.com/dp/B0HWGN1C5F",
  "beyond-the-boundaries": "https://www.amazon.com/dp/B0HWJH2Q7V",
};

/** Order of the books in the Collection block, left to right. */
export const collectionOrder: BookSlug[] = [
  "the-little-tornado",
  "no-true-secrets",
  "beyond-the-visible",
  "beyond-the-boundaries",
];
