import ServiceCard from "./ServiceCard";
import { SERVICES } from "lib/services";

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="services-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Υδραυλικές υπηρεσίες στην Αθήνα
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Πλήρης κάλυψη υδραυλικών αναγκών για κατοικίες και επαγγελματικούς χώρους στην Αθήνα – από την έκτακτη βλάβη
            έως την πλήρη ανακαίνιση.{" "}
            <a href="/yphresies" className="font-semibold text-navy-900 hover:underline">
              Όλες οι υπηρεσίες
            </a>
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.slug}
              icon={service.icon}
              title={service.title}
              description={service.shortDescription}
              href={`/yphresies/${service.slug}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
