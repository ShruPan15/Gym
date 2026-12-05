import clsx from "clsx";

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  intro,
  tone = "light",
  align = "left",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  accent?: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <p
        className={clsx(
          "eyebrow flex items-center gap-2",
          align === "center" && "justify-center",
          dark ? "text-white/60" : "text-muted",
        )}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />
        {index && <span>({index})</span>}
        {eyebrow}
      </p>
      <h2
        className={clsx(
          "display mt-4 text-[44px] sm:text-6xl lg:text-[76px]",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title} {accent && <span className="text-orange">{accent}</span>}
      </h2>
      {intro && (
        <p className={clsx("mt-5 max-w-xl text-base leading-relaxed sm:text-lg", align === "center" && "mx-auto", dark ? "text-white/65" : "text-muted")}>
          {intro}
        </p>
      )}
    </div>
  );
}
