/* Public copy of the two legal pages, taken word for word from
   "Hig_Writes_Website_Specific_Privacy_and_Terms.docx" (pages 1 and 2 only; the
   internal verification page is not published). A paragraph is a list of segments:
   plain strings, or { href, text } for a clickable internal link. */
export type Segment = string | { href: string; text: string };
export type Paragraph = Segment[];

export type LegalSection = { id: string; heading: string; paragraphs: Paragraph[] };

export type LegalPage = {
  slug: "privacy-policy" | "terms-and-conditions";
  /** The H1, split so the second part can take the gold italic treatment. */
  title: { lead: string; em: string };
  metaTitle: string;
  metaDescription: string;
  canonical: string;
  intro: Paragraph;
  sections: LegalSection[];
};

const SITE = "https://higwrites.com";

export const privacyPolicy: LegalPage = {
  slug: "privacy-policy",
  title: { lead: "Privacy", em: "Policy" },
  metaTitle: "Privacy Policy | Hig Writes",
  metaDescription:
    "Learn what information the Hig Writes contact form requests and how to contact Hig with questions about your privacy.",
  canonical: `${SITE}/privacy-policy`,
  intro: [
    "Hig Writes is an author website where visitors can learn about Hig, read about his books and send him a message. This privacy notice describes the personal information requested through the website’s contact form.",
  ],
  sections: [
    {
      id: "information-you-provide",
      heading: "Information you provide",
      paragraphs: [
        ["The contact form requests your full name, email address and message. You may also enter a subject, which is optional."],
        [
          "Please share only the information needed for your message. You do not need to include payment details or other sensitive personal information to send an inquiry.",
        ],
      ],
    },
    {
      id: "purpose-of-the-contact-form",
      heading: "Purpose of the contact form",
      paragraphs: [
        [
          "The form is provided so you can contact Hig about his books, share your thoughts, ask questions or send invitations for readings and interviews. The email address field allows you to provide a way to receive a reply.",
        ],
      ],
    },
    {
      id: "privacy-questions-and-requests",
      heading: "Privacy questions and requests",
      paragraphs: [
        [
          "If you have a question about the information you submit or wish to make a privacy-related request, contact Hig through the form at ",
          { href: "/contact", text: `${SITE}/contact` },
          ".",
        ],
      ],
    },
  ],
};

export const termsAndConditions: LegalPage = {
  slug: "terms-and-conditions",
  title: { lead: "Terms &", em: "Conditions" },
  metaTitle: "Terms & Conditions | Hig Writes",
  metaDescription: "Read the terms for browsing Hig Writes, using its book content and contacting the author.",
  canonical: `${SITE}/terms-and-conditions`,
  intro: [
    "Hig Writes is an author website introducing the writings of Hig. It features four books: The Little Tornado, No True Secrets, Beyond the Visible, and Beyond the Boundaries. These terms explain how visitors may use the website.",
  ],
  sections: [
    {
      id: "use-of-the-website",
      heading: "Use of the website",
      paragraphs: [
        [
          "You may browse the website for personal, lawful purposes, explore the book information and use the contact form to communicate with Hig. Do not interfere with website operations, attempt unauthorized access or send spam, abusive or unlawful messages.",
        ],
      ],
    },
    {
      id: "books-excerpts-and-website-content",
      heading: "Books, excerpts and website content",
      paragraphs: [
        [
          "The website features book descriptions, excerpts and visual materials. Intellectual property rights remain with their respective rights holders. You may share links to public pages and make uses permitted by law. Obtain the relevant rights holder’s permission before reproducing, distributing or commercially using protected material beyond what the law permits.",
        ],
      ],
    },
    {
      id: "information-and-perspectives",
      heading: "Information and perspectives",
      paragraphs: [
        [
          "The website presents writing about science, nature, philosophy and human experience. Book descriptions, excerpts and reflections are provided for information and discussion, not as individualized professional advice. Visitors should make their own assessment of the material.",
        ],
      ],
    },
    {
      id: "book-purchases",
      heading: "Book purchases",
      paragraphs: [
        [
          "The website presents information about books rather than an on-site checkout. If you purchase a copy elsewhere, the seller’s terms apply to that transaction.",
        ],
      ],
    },
    {
      id: "contact-and-privacy",
      heading: "Contact and privacy",
      paragraphs: [
        [
          "Use the contact form at ",
          { href: "/contact", text: `${SITE}/contact` },
          " for questions about the website, books or permissions. For information about personal data, see the Privacy Policy at ",
          { href: "/privacy-policy", text: `${SITE}/privacy-policy` },
          " once published.",
        ],
      ],
    },
  ],
};
