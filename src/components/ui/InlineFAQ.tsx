import { FAQSchema } from "@/components/seo/FAQSchema";
import type { FaqItem } from "@/lib/faq-data";

export function InlineFAQ({ items }: { items: FaqItem[] }) {
  return (
    <>
      <FAQSchema items={items} />
      <div className="divide-y divide-line border-t border-b border-line">
        {items.map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-display text-base font-semibold text-ink-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-700 rounded-sm">
              {item.question}
              <span
                aria-hidden="true"
                className="shrink-0 font-sans text-lg leading-none text-ink-600 group-open:hidden"
              >
                +
              </span>
              <span
                aria-hidden="true"
                className="hidden shrink-0 font-sans text-lg leading-none text-ink-600 group-open:inline"
              >
                &minus;
              </span>
            </summary>
            <p className="mt-3 max-w-prose text-sm leading-relaxed text-ink-700">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </>
  );
}
