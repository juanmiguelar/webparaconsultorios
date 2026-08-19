import { Plus } from "lucide-react";
import { FAQSchema } from "@/components/seo/FAQSchema";
import type { FaqItem } from "@/lib/faq-data";

export function InlineFAQ({ items }: { items: FaqItem[] }) {
  return (
    <>
      <FAQSchema items={items} />
      <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
        {items.map((item) => (
          <details
            key={item.question}
            className="group px-5 py-4 first:rounded-t-2xl last:rounded-b-2xl open:bg-slate-50/60 sm:px-6 sm:py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-sm">
              {item.question}
              <Plus
                className="size-5 shrink-0 text-teal-700 transition-transform duration-200 group-open:rotate-45"
                aria-hidden="true"
              />
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
    </>
  );
}
