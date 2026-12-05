import clsx from "clsx";

/**
 * Iron Harbor Fitness — CONCEPT mark (pending final approval / Higgsfield exploration).
 * Three forward-leaning bars read as "I H" and as motion; the orange wave
 * forming the H crossbar is the "harbor".
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 40" aria-hidden="true" className={clsx("shrink-0", className)}>
      <path d="M4 36h7L19 4h-7z" fill="currentColor" />
      <path d="M15 36h7L30 4h-7z" fill="currentColor" />
      <path d="M27 36h7L42 4h-7z" fill="currentColor" />
      <path
        d="M17.2 22.5c3.2-2.6 6.4-2.6 9.6 0s6.4 2.6 9.6 0"
        fill="none"
        stroke="#FF6B00"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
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
      <LogoMark className="h-8 w-9" />
      <span className="flex flex-col leading-none">
        <span className="whitespace-nowrap font-display text-[22px] font-extrabold uppercase italic tracking-tight">
          Iron Harbor
        </span>
        <span className="mt-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.42em] opacity-70">
          Fitness
        </span>
      </span>
    </span>
  );
}
