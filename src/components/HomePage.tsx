import { book } from "@/content/book";
import { home } from "@/content/home";
import { site, type Locale } from "@/content/site";
import { homeStructuredData } from "@/content/structured-data";
import { AmazonIcon } from "./AmazonIcon";
import { BookGallery } from "./BookGallery";
import { LogoEmblem } from "./Logo";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader, sectionHref } from "./SiteHeader";
import styles from "./HomePage.module.css";

// Sets each mention of the book's title in italics, in Spanish.
function withTitle(text: string) {
  return text.split(book.title).flatMap((part, index) =>
    index === 0
      ? [part]
      : [
          <cite key={index} lang="es">
            {book.title}
          </cite>,
          part,
        ],
  );
}

// Links each mention of the contact address and of the founder's site. The
// address goes first in the pattern: it contains the site's host.
function withLinks(text: string) {
  const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(${escape(site.email)}|${escape(site.founder.host)})`);
  return text.split(pattern).map((part, index) => {
    if (part === site.email) {
      return (
        <a key={index} href={`mailto:${site.email}`}>
          {part}
        </a>
      );
    }
    if (part === site.founder.host) {
      return (
        <a key={index} href={site.founder.url} hrefLang="es">
          {part}
        </a>
      );
    }
    return part;
  });
}

function mailto(subject: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent(`${subject} · ${site.name}`)}`;
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = home[locale];
  const { sections } = t;

  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        // "<" escaped, so no string in it can close the script.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData(locale)).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader locale={locale} />

      <main>
        {/* Navy in both themes (`dark`), under the navy header. */}
        <section className={`${styles.hero} dark`}>
          <div className={styles.mark}>
            <LogoEmblem className={styles.emblem} />
          </div>
          <p className={styles.eyebrow}>{t.eyebrow}</p>
          <h1 className={styles.headline}>
            <span>{t.headline[0]}</span> <span>{t.headline[1]}</span>
          </h1>
          <p className={styles.subtitle}>{t.subtitle}</p>
          <p className={styles.lede}>{t.lede}</p>
          <ul className={styles.ctas}>
            <li>
              <a className={styles.primary} href={sectionHref(locale, "about")}>
                {t.cta.about}
              </a>
            </li>
            <li>
              <a className={styles.secondary} href={sectionHref(locale, "contact")}>
                {t.cta.collaborate}
              </a>
            </li>
          </ul>
          <ul className={styles.facts}>
            {t.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </section>

        <section className={styles.concept} aria-labelledby="concept">
          <h2 id="concept" className={`${styles.label} ${styles.numbered}`}>
            {t.concept.label}
          </h2>
          <figure className={styles.quote}>
            <blockquote>
              <p>{t.concept.quote}</p>
            </blockquote>
            <figcaption>{t.concept.attribution}</figcaption>
          </figure>
          <p className={styles.conceptBody}>{t.concept.body}</p>
        </section>

        <section
          id={sections.about.id}
          className={styles.about}
          aria-labelledby="about-title"
        >
          <div className={styles.aboutIntro}>
            <div>
              <p className={`${styles.label} ${styles.numbered}`}>{t.about.label}</p>
              <h2 id="about-title" className={styles.title}>
                {t.about.title}
              </h2>
              {t.about.body.map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))}
              <p className={`${styles.body} ${styles.founderSite}`}>
                {t.about.founderSite}{" "}
                <a href={site.founder.url} hrefLang="es">
                  {site.founder.host}
                </a>
                .
              </p>
            </div>
            <dl className={styles.pillars}>
              {t.about.pillars.map((pillar) => (
                <div key={pillar.name}>
                  <dt>{pillar.name}</dt>
                  <dd>{pillar.text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.fields}>
            <h3 className={styles.label}>{t.about.fields.label}</h3>
            <p className={styles.fieldsIntro}>{t.about.fields.intro}</p>
            <ol>
              {t.about.fields.items.map((field, index) => (
                <li key={field.name}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4>{field.name}</h4>
                  <p>{field.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id={sections.areas.id}
          className={styles.areas}
          aria-labelledby="areas-title"
        >
          <div className={styles.sectionHead}>
            <p className={`${styles.label} ${styles.numbered}`}>{t.areas.label}</p>
            <h2 id="areas-title" className={styles.title}>
              {t.areas.title}
            </h2>
            <p className={styles.body}>{t.areas.intro}</p>
          </div>
          <ol className={styles.grid}>
            {t.areas.items.map((area, index) => (
              <li key={area.name} className={styles.area}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{area.name}</h3>
                <p>{area.description}</p>
                {area.firstTitle && (
                  <p className={styles.firstTitle}>
                    <span>{area.firstTitle.label}</span>
                    <cite lang="es">{area.firstTitle.work}</cite>
                    {area.firstTitle.by} {area.firstTitle.author}
                  </p>
                )}
                <a
                  className={styles.areaAction}
                  href={
                    "subject" in area.action
                      ? mailto(area.action.subject)
                      : sectionHref(locale, area.action.section)
                  }
                >
                  {area.action.label}
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.model} aria-labelledby="model-title">
          <div className={styles.sectionHead}>
            <p className={`${styles.label} ${styles.numbered}`}>{t.model.label}</p>
            <h2 id="model-title" className={styles.title}>
              {t.model.title}
            </h2>
            {t.model.body.map((paragraph) => (
              <p key={paragraph} className={styles.body}>
                {paragraph}
              </p>
            ))}
          </div>
          <dl className={`${styles.pillars} ${styles.roles}`}>
            {t.model.roles.map((role) => (
              <div key={role.name}>
                <dt>{role.name}</dt>
                <dd>{role.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.network} aria-labelledby="network-title">
          <div className={styles.networkInner}>
            <div>
              <p className={`${styles.label} ${styles.numbered}`}>{t.network.label}</p>
              <h2 id="network-title" className={styles.title}>
                {t.network.title}
              </h2>
              <p className={styles.body}>{t.network.intro}</p>
              <a className={`${styles.primary} ${styles.networkAction}`} href={mailto(t.network.label)}>
                {t.network.action}
              </a>
            </div>
            <dl className={styles.partners}>
              {t.network.items.map((item) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          id={sections.book.id}
          className={styles.book}
          aria-labelledby="book-title"
        >
          <div className={styles.sectionHead}>
            <p className={`${styles.label} ${styles.numbered}`}>{t.book.label}</p>
            <h2 id="book-title" className={styles.title}>
              {t.book.title}
            </h2>
            <p className={styles.body}>{withTitle(t.book.intro)}</p>
          </div>
          <div className={styles.bookInner}>
            <BookGallery labels={t.book.gallery} />
            <div className={styles.bookText}>
              <p className={styles.bookTitle}>
                <cite lang="es">{book.title}</cite>
                <span>
                  {t.book.by} {book.author}
                </span>
              </p>
              {t.book.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.bookBody}>
                  {withTitle(paragraph)}
                </p>
              ))}
              {t.book.note && <p className={styles.bookNote}>{t.book.note}</p>}
              {book.amazonUrl[locale] && (
                <a
                  className={`${styles.primary} ${styles.buy}`}
                  href={book.amazonUrl[locale]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <AmazonIcon className={styles.buyIcon} />
                  {t.book.buy}
                </a>
              )}
              {book.otherStoreUrl[locale] && t.book.otherStore && (
                <p className={styles.otherStore}>
                  {t.book.otherStore.question}{" "}
                  <a
                    href={book.otherStoreUrl[locale]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.book.otherStore.link}
                  </a>
                </p>
              )}
            </div>
          </div>
        </section>

        <section id={t.faq.id} className={styles.faq} aria-labelledby="faq-title">
          <div className={styles.sectionHead}>
            <p className={`${styles.label} ${styles.numbered}`}>{t.faq.label}</p>
            <h2 id="faq-title" className={styles.title}>
              {t.faq.title}
            </h2>
          </div>
          {/* Not exclusive: a reader can keep several answers open. */}
          <div className={styles.questions}>
            {t.faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{withLinks(item.answer)}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          id={sections.contact.id}
          className={`${styles.contact} dark`}
          aria-labelledby="contact-title"
        >
          <p className={`${styles.label} ${styles.numbered}`}>{t.contact.label}</p>
          <h2 id="contact-title">{t.contact.title}</h2>
          <p>{t.contact.body}</p>
          <ul className={styles.actions}>
            <li>
              <a className={styles.primary} href={`mailto:${site.email}`}>
                {t.contact.email}
                <span>{site.email}</span>
              </a>
            </li>
            <li>
              <a
                className={styles.secondary}
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.contact.instagram}
                <span>{site.instagram.handle}</span>
              </a>
            </li>
          </ul>
          <p className={styles.personal}>
            <strong>{t.contact.personal.question}</strong> {t.contact.personal.text}{" "}
            <a href={site.founder.url} hrefLang="es">
              {site.founder.host}
            </a>
            .
          </p>
        </section>
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
