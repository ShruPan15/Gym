import clsx from "clsx";
import { Crown, Users } from "lucide-react";
import { intensityLabel, tierLabel, type ClassType } from "@/config/data";

/** Three-bar intensity meter. Always paired with a text label (not colour alone). */
export function IntensityMeter({ level, tone = "dark" }: { level: 1 | 2 | 3; tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="flex items-end gap-[3px]">
        {[1, 2, 3].map((i) => (
          <span
            key={i}
            className={clsx(
              "w-[5px] rounded-sm",
              i === 1 ? "h-2" : i === 2 ? "h-3" : "h-4",
              i <= level ? "bg-orange" : tone === "dark" ? "bg-white/20" : "bg-navy/15",
            )}
          />
        ))}
      </span>
      <span>{intensityLabel[level]} intensity</span>
    </span>
  );
}

/** Membership eligibility for a class tier. */
export function TierBadge({ tier, tone = "dark", className }: { tier: ClassType["tier"]; tone?: "dark" | "light"; className?: string }) {
  const premium = tier === "premium";
  const Icon = premium ? Crown : Users;
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
        premium
          ? "bg-orange text-navy"
          : tone === "dark"
            ? "bg-white/90 text-navy"
            : "bg-navy text-white",
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {tierLabel[tier]}
    </span>
  );
}
