export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <div className="border-t border-b border-line py-5">
      <p className="text-sm font-semibold uppercase tracking-wide text-ink-950">
        Lo esencial
      </p>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-ink-700">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
