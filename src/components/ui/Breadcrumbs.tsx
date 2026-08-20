import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

/**
 * `items` should include the current page as the last (non-linked) entry.
 * The same list feeds both the visible nav and the BreadcrumbList JSON-LD,
 * so they can never drift apart.
 */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <nav aria-label="Ruta de navegación" className="text-sm">
        <ol className="flex flex-wrap items-center gap-2 text-ink-600">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-ink-900">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="rounded-sm transition-colors hover:text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700"
                  >
                    {item.name}
                  </Link>
                )}
                {!isLast ? <span aria-hidden="true">/</span> : null}
              </li>
            );
          })}
        </ol>
      </nav>
      <BreadcrumbSchema
        items={items.map((item) => ({
          name: item.name,
          url: `${siteConfig.url}${item.path === "/" ? "" : item.path}`,
        }))}
      />
    </>
  );
}
