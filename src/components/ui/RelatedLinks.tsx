import Link from "next/link";

export type RelatedLink = {
  label: string;
  href: string;
  description: string;
};

export function RelatedLinks({ links }: { links: RelatedLink[] }) {
  return (
    <nav aria-label="Enlaces relacionados" className="divide-y divide-line border-t border-b border-line">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="group flex items-baseline justify-between gap-6 py-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
        >
          <span>
            <span className="font-display text-base font-semibold text-ink-950 group-hover:text-accent-700">
              {link.label}
            </span>
            <span className="mt-0.5 block text-sm leading-relaxed text-ink-700">
              {link.description}
            </span>
          </span>
          <span className="shrink-0 text-ink-600 group-hover:text-accent-700" aria-hidden="true">
            →
          </span>
        </Link>
      ))}
    </nav>
  );
}
