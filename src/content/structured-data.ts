import { book } from "./book";
import { home } from "./home";
import { site, type Locale } from "./site";

// Structured data (schema.org, as JSON-LD) for the home page: the site, the
// association, the founder's book and the page's questions. The founder and the book carry the ids
// her own site gives them (turesiliencia.com), so search engines can tell
// they are the same person and book on both sites.
const at = (path: string) => new URL(path, site.url).href;
const founderId = new URL("/#person", site.founder.url).href;
const bookId = new URL("/#libro", site.founder.url).href;
export const organizationId = at("/#organization");

export function homeStructuredData(locale: Locale) {
  const t = home[locale];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": at("/#website"),
        url: at("/"),
        name: site.name,
        inLanguage: ["es", "en"],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "NGO",
        "@id": organizationId,
        name: t.organizationName,
        alternateName: site.name,
        url: at("/"),
        logo: at("/apple-icon.png"),
        description: t.meta.description,
        email: `mailto:${site.email}`,
        sameAs: [site.instagram.url],
        founder: { "@type": "Person", "@id": founderId, name: site.founder.name, url: site.founder.url },
      },
      {
        "@type": "Book",
        "@id": bookId,
        name: book.title,
        inLanguage: "es",
        author: { "@type": "Person", "@id": founderId, name: book.author },
        ...(book.amazonUrl[locale] ? { sameAs: [book.amazonUrl[locale]] } : {}),
      },
      {
        // The questions answered on the page, in its language.
        "@type": "FAQPage",
        "@id": at(`${site.paths[locale]}#${t.faq.id}`),
        url: at(site.paths[locale]),
        inLanguage: locale,
        isPartOf: { "@id": at("/#website") },
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
