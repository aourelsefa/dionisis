import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaPhone } from "react-icons/fa";

import Header from "components/Header";
import Footer from "components/Footer";
import { getPartnerBySlug, PARTNERS, partnerPhoneHref } from "lib/partners";
import { getSiteUrl } from "lib/site";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return PARTNERS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const partner = getPartnerBySlug(params.slug);
  if (!partner) return {};

  const canonicalPath = `/synergates/${partner.slug}`;

  return {
    title: partner.seo.title,
    description: partner.seo.description,
    keywords: partner.seo.keywords,
    alternates: { canonical: canonicalPath },
    robots: { index: false, follow: true },
    openGraph: {
      title: partner.seo.title,
      description: partner.seo.description,
      locale: "el_GR",
      type: "article",
      url: canonicalPath,
    },
  };
}

export default function PartnerPage({ params }: PageProps) {
  const partner = getPartnerBySlug(params.slug);
  if (!partner) notFound();

  const phoneHref = partnerPhoneHref(partner.phone);
  const Icon = partner.icon;
  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/synergates/${partner.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Αρχική", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Συνεργάτες", item: `${siteUrl}/synergates` },
      { "@type": "ListItem", position: 3, name: partner.tradeTitle, item: pageUrl },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

        <section className="border-b border-navy-100 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-navy-600">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="hover:underline">
                    Αρχική
                  </a>
                </li>
                <li aria-hidden className="text-navy-400">
                  /
                </li>
                <li>
                  <a href="/synergates" className="hover:underline">
                    Συνεργάτες
                  </a>
                </li>
                <li aria-hidden className="text-navy-400">
                  /
                </li>
                <li className="font-medium text-navy-900">{partner.tradeTitle}</li>
              </ol>
            </nav>

            <div className="mt-6 max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-wide text-navy-600">Συνεργάτης του ΜΕΡΑΚΛΗΣ</p>
              <div className="mt-4 flex items-start gap-4">
                <span
                  className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800"
                  aria-hidden
                >
                  <Icon className="h-7 w-7" />
                </span>
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{partner.tradeTitle}</h1>
                  <p className="mt-2 text-lg font-medium text-navy-800">{partner.name}</p>
                </div>
              </div>
              <p className="mt-6 text-lg leading-relaxed text-navy-700">{partner.content.intro}</p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:w-auto"
                >
                  Καλέστε: {partner.phone}
                  <FaPhone className="h-4 w-4" aria-hidden />
                </a>
                <a
                  href="/synergates"
                  className="inline-flex w-full items-center justify-center rounded-lg border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50 sm:w-auto"
                >
                  Όλοι οι συνεργάτες
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <article className="lg:col-span-8">
                <div className="prose prose-navy max-w-none">
                  {partner.content.sections.map((section) => (
                    <section key={section.heading} className="mt-10 first:mt-0">
                      <h2 className="text-2xl font-bold tracking-tight text-navy-900">{section.heading}</h2>
                      {section.paragraphs.map((p) => (
                        <p key={p} className="mt-4 leading-relaxed text-navy-700">
                          {p}
                        </p>
                      ))}
                      {section.bullets?.length ? (
                        <ul className="mt-4 list-disc pl-5 text-navy-700">
                          {section.bullets.map((b) => (
                            <li key={b} className="mt-2">
                              {b}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </section>
                  ))}
                </div>
              </article>

              <aside className="lg:col-span-4">
                <div className="sticky top-24 rounded-2xl border border-navy-100 bg-navy-50/50 p-6">
                  <h2 className="text-lg font-bold text-navy-900">Επικοινωνία συνεργάτη</h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy-700">
                    Καλέστε απευθείας τον {partner.name} για εκτίμηση ή ραντεβού. Η υδραυλική επικοινωνία του ΜΕΡΑΚΛΗΣ
                    παραμένει στο 6973058823.
                  </p>
                  <div className="mt-5 flex flex-col gap-3">
                    <a
                      href={phoneHref}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
                    >
                      {partner.phone}
                      <FaPhone className="h-4 w-4" aria-hidden />
                    </a>
                    <a
                      href="/yphresies"
                      className="inline-flex items-center justify-center rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50"
                    >
                      Υδραυλικές υπηρεσίες
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
