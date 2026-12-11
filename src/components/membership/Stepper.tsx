import clsx from "clsx";
import { Check } from "lucide-react";

const steps = ["Plan", "Account", "Review", "Payment", "Confirmed"];

/** Checkout progress indicator. `current` is the 0-based index of the active step. */
export function Stepper({ current }: { current: number }) {
  return (
    <ol aria-label="Checkout progress" className="flex items-center gap-2 overflow-x-auto pb-1 text-sm [scrollbar-width:none]">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={s} className="flex shrink-0 items-center gap-2" aria-current={active ? "step" : undefined}>
            <span
              className={clsx(
                "grid h-7 w-7 place-items-center rounded-full text-xs font-bold",
                done && "bg-orange text-navy",
                active && "bg-white text-navy ring-4 ring-orange/40",
                !done && !active && "bg-white/10 text-white/50",
              )}
            >
              {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : i + 1}
            </span>
            <span className={clsx("font-medium", active ? "text-white" : done ? "text-white/80" : "text-white/45")}>
              {s}
              {done && <span className="sr-only"> (completed)</span>}
            </span>
            {i < steps.length - 1 && <span aria-hidden className={clsx("mx-1 h-px w-6 sm:w-10", done ? "bg-orange" : "bg-white/20")} />}
          </li>
        );
      })}
    </ol>
  );
}
