import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type RelatedLink = {
  label: string;
  href: string;
  description: string;
};

export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  return (
    <nav aria-label="Enlaces relacionados" className="grid gap-4 sm:grid-cols-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex flex-col justify-between rounded-2xl border border-slate-200 p-5 transition-colors hover:border-teal-200 hover:bg-teal-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <div>
            <p className="font-display text-base font-semibold text-navy-950">
              {link.label}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {link.description}
            </p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
            Ver más
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      ))}
    </nav>
  );
}
