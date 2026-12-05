import clsx from "clsx";

import { LOGO_VIEWBOX, logoMarkPaths } from "./logoMarkPaths";

/** Iron Harbor Fitness mark: "IH" bars with an orange harbor wave (Higgsfield-generated). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} aria-hidden="true" className={clsx("shrink-0", className)}>
      {logoMarkPaths.map((p, i) => (
        <path key={i} d={p.d} fill={p.accent ? "#FF6B00" : "currentColor"} />
      ))}
    </svg>
  );
}

export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2.5",
        tone === "light" ? "text-white" : "text-navy",
        className,
      )}
    >
      <LogoMark className="h-7 w-[53px]" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[22px] font-extrabold uppercase italic tracking-tight">
          Iron Harbor
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.38em] opacity-70">
          Fitness
        </span>
      </span>
    </span>
  );
}
