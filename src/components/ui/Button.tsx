import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-[var(--ease-brand)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  // Navy text on orange keeps contrast at AA (~6.9:1); white on orange does not.
  primary: "bg-orange text-navy hover:bg-orange-300 shadow-[0_10px_30px_-10px_rgba(255,107,0,.7)]",
  secondary: "border border-white/30 text-white hover:border-white hover:bg-white hover:text-navy",
  ghost: "border border-navy/15 text-navy hover:border-navy hover:bg-navy hover:text-white",
  dark: "bg-navy text-white hover:bg-harbor",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-[15px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={clsx(base, variants[variant], sizes[size], className)}>
      {children}
      {arrow && (
        <span
          className={clsx(
            "grid h-6 w-6 place-items-center rounded-full transition-transform duration-300 group-hover/btn:rotate-45",
            variant === "primary" ? "bg-navy text-orange" : "bg-current/10",
          )}
        >
          <ArrowUpRight className={clsx("h-3.5 w-3.5", variant !== "primary" && "text-current")} aria-hidden />
        </span>
      )}
    </Link>
  );
}

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return clsx(base, variants[variant], sizes[size], className);
}
