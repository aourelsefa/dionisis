import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "components/Header";
import Footer from "components/Footer";
import { getServiceBySlug, SERVICES } from "lib/services";
import { NAP } from "lib/nap";
import { getSiteUrl } from "lib/site";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};

  const canonicalPath = `/yphresies/${service.slug}`;
  const imageAlt = service.heroImageAlt || service.title;

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      locale: "el_GR",
      type: "article",
      url: canonicalPath,
      images: service.heroImageSrc
        ? [{ url: service.heroImageSrc, alt: imageAlt }]
        : [{ url: "/hero.jpg", alt: imageAlt }],
    },
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/yphresies/${service.slug}`;
  const related = (service.related || [])
    .map((slug) => getServiceBySlug(slug))
    .filter(Boolean) as typeof SERVICES;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: service.title,
        description: service.seo.description,
        url: pageUrl,
        areaServed: "Athens, Greece",
        provider: {
          "@type": "Plumber",
          name: NAP.brand,
          telephone: NAP.phoneE164,
          url: siteUrl,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.content.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Αρχική", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Υπηρεσίες", item: `${siteUrl}/yphresies` },
          { "@type": "ListItem", position: 3, name: service.title, item: pageUrl },
        ],
      },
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
                  <a href="/yphresies" className="hover:underline">
                    Υπηρεσίες
                  </a>
                </li>
                <li aria-hidden className="text-navy-400">
                  /
                </li>
                <li className="font-medium text-navy-900">{service.title}</li>
              </ol>
            </nav>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">{service.title}</h1>
                <p className="mt-4 text-lg leading-relaxed text-navy-700">{service.content.intro}</p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href="/epikoinonia"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:w-auto"
                  >
                    Ζητήστε προσφορά / ραντεβού
                  </a>
                  <a
                    href={NAP.phoneHref}
                    className="inline-flex w-full items-center justify-center rounded-lg border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50 sm:w-auto"
                  >
                    Καλέστε: {NAP.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                {service.heroImageSrc ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-navy-100 bg-navy-50 shadow-sm">
                    <Image
                      src={service.heroImageSrc}
                      alt={service.heroImageAlt || service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      priority
                    />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <article className="lg:col-span-8">
                <div className="prose prose-navy max-w-none">
                  {service.content.sections.map((section) => (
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

                <section className="mt-14">
                  <h2 className="text-2xl font-bold tracking-tight text-navy-900">Συχνές ερωτήσεις</h2>
                  <div className="mt-6 space-y-4">
                    {service.content.faqs.map((faq) => (
                      <details key={faq.q} className="group rounded-xl border border-navy-100 bg-white px-5 py-4">
                        <summary className="cursor-pointer list-none font-semibold text-navy-900">
                          {faq.q}
                          <span className="ml-2 text-navy-400 group-open:hidden" aria-hidden>
                            +
                          </span>
                          <span className="ml-2 hidden text-navy-400 group-open:inline" aria-hidden>
                            –
                          </span>
                        </summary>
                        <p className="mt-3 leading-relaxed text-navy-700">{faq.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </article>

              <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-6">
                  <div className="rounded-2xl border border-navy-100 bg-navy-50/50 p-6">
                    <h2 className="text-lg font-bold text-navy-900">Χρειάζεστε υδραυλικό στην Αθήνα;</h2>
                    <p className="mt-3 text-sm leading-relaxed text-navy-700">
                      Εξηγούμε καθαρά τι χρειάζεται, προτείνουμε πρακτικές λύσεις και προχωράμε με συνέπεια στην εργασία.
                    </p>
                    <div className="mt-5 flex flex-col gap-3">
                      <a
                        href="/epikoinonia"
                        className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
                      >
                        Επικοινωνία
                      </a>
                      <a
                        href="/#gallery"
                        className="inline-flex items-center justify-center rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50"
                      >
                        Δείτε φωτογραφίες έργων
                      </a>
                    </div>
                  </div>

                  {related.length > 0 ? (
                    <div className="rounded-2xl border border-navy-100 bg-white p-6">
                      <h2 className="text-lg font-bold text-navy-900">Σχετικές υπηρεσίες</h2>
                      <ul className="mt-4 space-y-2 text-sm">
                        {related.map((item) => (
                          <li key={item.slug}>
                            <Link href={`/yphresies/${item.slug}`} className="text-navy-700 hover:text-navy-900 hover:underline">
                              {item.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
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
