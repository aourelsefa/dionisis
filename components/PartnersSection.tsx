import Link from "next/link";
import { FaPhone } from "react-icons/fa";

import { PARTNERS, partnerPhoneHref } from "lib/partners";

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="scroll-mt-24 border-t border-navy-100 bg-navy-50/40 py-16 sm:py-20 lg:py-24"
      aria-labelledby="partners-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="partners-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Συνεργάτες
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Για εργασίες εκτός υδραυλικού, συνεργαζόμαστε με αξιόπιστους εξωτερικούς επαγγελματίες. Η επικοινωνία γίνεται
            απευθείας μαζί τους.{" "}
            <a href="/synergates" className="font-semibold text-navy-900 hover:underline">
              Όλοι οι συνεργάτες
            </a>
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PARTNERS.map((partner) => {
            const Icon = partner.icon;
            const href = `/synergates/${partner.slug}`;
            const phoneHref = partnerPhoneHref(partner.phone);

            return (
              <article
                key={partner.slug}
                className="flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800"
                    aria-hidden
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy-500">Συνεργάτης</p>
                    <h3 className="mt-1 text-lg font-semibold text-navy-900">{partner.tradeTitle}</h3>
                    <p className="mt-0.5 text-sm font-medium text-navy-700">{partner.name}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-600">{partner.shortDescription}</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Link
                    href={href}
                    className="inline-flex w-full items-center justify-center rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800 sm:w-auto"
                  >
                    Περισσότερα
                  </Link>
                  <a
                    href={phoneHref}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-navy-50 sm:w-auto"
                  >
                    {partner.phone}
                    <FaPhone className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
