import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Breadcrumbs from "@/components/Breadcrumbs";
import Sidebar from "@/components/Sidebar";
import PriceTable from "@/components/PriceTable";
import Infographic from "@/components/Infographic";
import RenovationCalculator from "@/components/RenovationCalculator";
import FaqAccordion from "@/components/FaqAccordion";
import Callout from "@/components/Callout";
import ProjectImage from "@/components/ProjectImage";
import JsonLd from "@/components/JsonLd";
import ContactPage, { contactMeta } from "@/components/ContactPage";
import { AuthorBox, ReviewedByLine } from "@/components/AuthorBox";
import TableOfContents from "@/components/TableOfContents";
import LeadForm from "@/components/LeadForm";
import Block from "@/components/Block";
import { getAllPages, getPageBySlug, formatUpdated, extractHeadings } from "@/lib/content";
import { site } from "@/config/site";

export const dynamicParams = false;

const CONTACT_SLUG = "contact";

export function generateStaticParams() {
  // slugs חייבים להיות ASCII - שמות קבצים לא-לטיניים בתוצר שוברים את הפריסה ב-Vercel
  return [...getAllPages().map((p) => p.slug), CONTACT_SLUG].map((slug) => ({ slug }));
}

async function resolveSlug(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return decodeURIComponent(slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const slug = await resolveSlug(params);
  if (slug === CONTACT_SLUG) {
    return { ...contactMeta, alternates: { canonical: `/${CONTACT_SLUG}` } };
  }
  const page = getPageBySlug(slug);
  if (!page) return {};
  const { frontmatter: fm } = page;
  return {
    title: fm.metaTitle ?? fm.title,
    description: fm.description,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: fm.metaTitle ?? fm.title,
      description: fm.description,
      url: `/${page.slug}`,
    },
  };
}

export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const slug = await resolveSlug(params);
  if (slug === CONTACT_SLUG) return <ContactPage />;
  const page = getPageBySlug(slug);
  if (!page) notFound();
  const { frontmatter: fm } = page;
  const isService = page.kind === "services" || page.kind === "areas";

  const parent = fm.parent ? getPageBySlug(fm.parent) : undefined;
  const crumbs = [
    ...(parent ? [{ title: parent.frontmatter.title, href: `/${parent.slug}` }] : []),
    { title: fm.title },
  ];

  // תשובה ישירה מתחת ל-H1: שדה answer, ואם חסר, הפסקה הראשונה של הגוף (שיוצאת מהגוף כדי לא לחזור)
  const { answer, body } = splitAnswer(page.body, fm.answer);
  // הטופס יורד אל אחרי התוכן המרכזי הראשון: אחרי טבלת המחירים אם יש, ואחרת אחרי גוף העמוד
  const formAfterPrices = isService && !!fm.prices && /<PriceTable\s*\/>/.test(body);
  const leadForm = (
    <div id="lead-form" className="my-8 scroll-mt-20">
      <LeadForm pageTitle={fm.title} />
    </div>
  );

  // כותרות ה-H2 לתוכן העניינים ולעיגון anchor-ים (sitelinks)
  const headings = extractHeadings(body);
  // ה-H2-ים מרונדרים בסדר הופעתם בגוף - צמדנו כל אחד ל-id המתאים לפי אינדקס
  let headingIndex = 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Breadcrumbs crumbs={crumbs} />
      <div className="flex flex-col gap-10 lg:flex-row">
        <article className="min-w-0 flex-1">
          <header className="mb-4">
            <h1 className="text-2xl font-black leading-tight text-ink-900 sm:text-3xl md:text-4xl">{fm.title}</h1>
            <p className="mt-2 text-xs text-ink-500 sm:text-sm">
              <time>עודכן לאחרונה: {formatUpdated(fm.updated)}</time>
            </p>
          </header>
          {answer && (
            <section aria-label="התשובה בקצרה" className="mb-6 rounded-xl border-r-4 border-navy-900 bg-navy-50 p-4 sm:p-5">
              <div className="text-base leading-relaxed text-ink-900 [&_a]:font-medium [&_a]:text-navy-700 [&_a]:underline [&>p]:m-0">
                <MDXRemote source={answer} />
              </div>
              {isService && (
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href="#lead-form"
                    className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-700"
                  >
                    קבלו הצעת מחיר
                  </a>
                  <a
                    href={`tel:${site.phoneIntl}`}
                    className="rounded-lg border border-navy-900 px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-white"
                  >
                    חייגו {site.phone}
                  </a>
                </div>
              )}
            </section>
          )}
          <ReviewedByLine />
          <TableOfContents headings={headings} />
          <div className="prose-he">
            <MDXRemote
              source={body}
              components={{
                PriceTable: () =>
                  fm.prices ? (
                    <>
                      <PriceTable prices={fm.prices} />
                      {formAfterPrices && leadForm}
                    </>
                  ) : null,
                Block: ({ id }: { id: string }) => <Block id={id} fm={fm} />,
                Infographic: () => (fm.infographic ? <Infographic data={fm.infographic} /> : null),
                RenovationCalculator: () => <RenovationCalculator />,
                Callout,
                ProjectImage,
                h2: (props) => {
                  const id = headings[headingIndex++]?.id;
                  return <h2 id={id} className="scroll-mt-6" {...props} />;
                },
              }}
            />
          </div>
          {isService && !formAfterPrices && leadForm}
          {fm.faq && <FaqAccordion items={fm.faq} />}
          <AuthorBox />
          <CtaStrip />
        </article>
        <Sidebar services={fm.sidebar} areas={fm.areas} currentSlug={page.slug} />
      </div>

      {isService && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: fm.title,
            description: fm.description,
            url: `${site.url}/${page.slug}`,
            provider: { "@id": `${site.url}/#business` },
            areaServed: { "@type": "Country", name: "ישראל" },
          }}
        />
      )}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          url: `${site.url}/${page.slug}`,
          name: fm.metaTitle ?? fm.title,
          author: { "@type": "Organization", name: site.name, url: site.url },
          reviewedBy: {
            "@type": "Person",
            name: site.founder,
            jobTitle: "קבלן שיפוצים",
            description: `קבלן שיפוצים עם יותר מ-${site.founderYears} שנות ניסיון`,
            url: `${site.url}/about`,
          },
        }}
      />
      {fm.faq && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: fm.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}
    </div>
  );
}

/**
 * מפריד את התשובה הישירה מגוף העמוד.
 * עם answer ב-frontmatter: הגוף נשאר כמו שהוא.
 * בלי answer: הפסקה הראשונה (אם היא טקסט רגיל ולא כותרת, רשימה או רכיב) הופכת לתשובה ויוצאת מהגוף.
 */
function splitAnswer(raw: string, fmAnswer?: string): { answer?: string; body: string } {
  if (fmAnswer) return { answer: fmAnswer, body: raw };
  const text = raw.replace(/^\s+/, "");
  const m = text.match(/^([^\n]+(?:\r?\n[^\r\n]+)*)(?:\r?\n\s*\r?\n|$)/);
  if (!m || /^[#<>|\-*\d]/.test(m[1])) return { body: raw };
  return { answer: m[1], body: text.slice(m[0].length) };
}

function CtaStrip() {
  return (
    <div className="mt-10 rounded-xl bg-navy-950 p-6 text-white">
      <h2 className="text-xl font-bold">מוכנים להתחיל?</h2>
      <p className="mt-1 text-sm text-slate-300">
        השאירו פרטים או חייגו - ונחזור אליכם עם הצעת מחיר משתלמת, בלי התחייבות.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={`tel:${site.phoneIntl}`}
          className="rounded-lg bg-brand-600 px-5 py-2.5 font-bold text-white hover:bg-brand-700"
        >
          חייגו: {site.phone}
        </a>
        <a
          href="/contact"
          className="rounded-lg border border-white/25 px-5 py-2.5 font-bold hover:border-white/60 hover:bg-white/5"
        >
          השאירו פרטים
        </a>
      </div>
    </div>
  );
}
