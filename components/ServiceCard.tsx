import type { IconType } from "react-icons";
import Link from "next/link";

export interface ServiceCardProps {
  icon: IconType;
  title: string;
  description: string;
  href?: string;
}

export default function ServiceCard({ icon: Icon, title, description, href = "#contact" }: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700"
    >
      <span
        className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy-50 text-navy-800 transition group-hover:bg-navy-900 group-hover:text-white"
        aria-hidden
      >
        <Icon className="h-6 w-6" />
      </span>
      <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">{description}</p>
      <span className="mt-4 text-sm font-medium text-navy-800 group-hover:underline">
        {href === "#contact" ? "Επικοινωνία →" : "Περισσότερα →"}
      </span>
    </Link>
  );
}
