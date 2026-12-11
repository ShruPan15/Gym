import clsx from "clsx";
import { Plus } from "lucide-react";

/** Accessible FAQ list built on native <details>/<summary>. */
export function Faq({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <ul className={clsx("divide-y divide-navy/10 border-y border-navy/10", className)}>
      {items.map((f) => (
        <li key={f.q}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-navy/15 transition-transform duration-300 group-open:rotate-45 group-open:border-orange group-open:bg-orange">
                <Plus className="h-4 w-4" aria-hidden />
              </span>
            </summary>
            <p className="max-w-3xl pb-7 pr-14 text-[16px] leading-relaxed text-charcoal/80">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
