import { Check } from "lucide-react";

export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-6">
      <p className="font-display text-sm font-semibold uppercase tracking-wide text-teal-800">
        Lo esencial
      </p>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
            <Check className="mt-0.5 size-4 shrink-0 text-teal-700" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
