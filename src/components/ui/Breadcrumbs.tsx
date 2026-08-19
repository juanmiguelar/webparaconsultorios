import Link from "next/link";
import { ChevronRight } from "lucide-react";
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
        <ol className="flex flex-wrap items-center gap-1.5 text-slate-500">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {isLast ? (
                  <span aria-current="page" className="font-medium text-navy-900">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="rounded-sm transition-colors hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    {item.name}
                  </Link>
                )}
                {!isLast ? (
                  <ChevronRight className="size-3.5 text-slate-400" aria-hidden="true" />
                ) : null}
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
