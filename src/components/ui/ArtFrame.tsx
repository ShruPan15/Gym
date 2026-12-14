import clsx from "clsx";
import { Camera } from "lucide-react";
import { site } from "@/config/site";
import { responsive } from "@/lib/responsive";

export type ArtVariant = "ember" | "tide" | "dusk" | "flare";

/**
 * Art-directed image slot. Renders a brand "kinetic blur" field
 * (navy + orange energy, streaks and film grain) until the final
 * Higgsfield photography is dropped in via `src`.
 */
const fields: Record<ArtVariant, string> = {
  ember:
    "radial-gradient(60% 70% at 70% 30%, #ff6b00 0%, rgba(255,107,0,.55) 30%, transparent 70%), radial-gradient(50% 60% at 15% 90%, #ff9a4d 0%, transparent 70%), linear-gradient(160deg, #14263d 0%, #0b1728 100%)",
  tide:
    "radial-gradient(55% 60% at 25% 25%, #1c3352 0%, transparent 70%), radial-gradient(45% 55% at 85% 80%, #ff6b00 0%, rgba(255,107,0,.35) 40%, transparent 75%), linear-gradient(200deg, #0b1728 0%, #060e1a 100%)",
  dusk:
    "radial-gradient(70% 60% at 50% 100%, #ff6b00 0%, rgba(255,107,0,.4) 35%, transparent 75%), radial-gradient(60% 50% at 80% 10%, #2a4a74 0%, transparent 70%), linear-gradient(180deg, #14263d 0%, #0b1728 100%)",
  flare:
    "radial-gradient(40% 80% at 40% 50%, #ff8a2b 0%, #ff6b00 25%, rgba(255,107,0,.3) 55%, transparent 80%), linear-gradient(90deg, #0b1728 0%, #14263d 100%)",
};

export function ArtFrame({
  variant = "ember",
  note,
  src,
  alt = "",
  className,
  children,
  noteTone = "light",
  notePos = "tl",
  priority = false,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  variant?: ArtVariant;
  note?: string;
  src?: string;
  alt?: string;
  className?: string;
  children?: React.ReactNode;
  noteTone?: "light" | "dark";
  notePos?: "tl" | "tr" | "bl" | "br";
  priority?: boolean;
  imgClassName?: string;
  /** Rendered width hint for srcset selection. */
  sizes?: string;
}) {
  return (
    <div className={clsx("grain isolate overflow-hidden bg-navy", !/\b(absolute|fixed)\b/.test(className ?? "") && "relative", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img {...(src.startsWith("/") ? responsive(src) : { src })} sizes={sizes} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={clsx("absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-brand)] group-hover:scale-105", imgClassName)} />
      ) : (
        <>
          <div
            className="absolute -inset-[15%] blur-2xl transition-transform duration-[1400ms] ease-[var(--ease-brand)] group-hover:scale-110"
            style={{ backgroundImage: fields[variant] }}
          />
          <div className="streaks absolute inset-0 opacity-80 [mask-image:linear-gradient(90deg,transparent,black_30%,black_70%,transparent)]" />
        </>
      )}
      {children}
      {!src && note && site.showAssetNotes && (
        <span
          className={clsx(
            "absolute z-10 inline-flex max-w-[85%] items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium backdrop-blur-sm",
            noteTone === "light" ? "bg-black/30 text-white/75" : "bg-white/70 text-navy/70",
            { tl: "left-3 top-3", tr: "right-3 top-3", bl: "bottom-3 left-3", br: "bottom-3 right-3" }[notePos],
          )}
          title="Photography slot — final image to be generated in Higgsfield"
        >
          <Camera className="h-3 w-3 shrink-0" aria-hidden />
          <span className="truncate">{note}</span>
        </span>
      )}
    </div>
  );
}
