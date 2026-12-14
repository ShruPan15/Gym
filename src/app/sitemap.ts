import type { MetadataRoute } from "next";
import { classTypes } from "@/config/classes";
import { products } from "@/config/products";
import { siteUrl } from "@/config/site";
import { trainers } from "@/config/trainers";

export const dynamic = "force-static";

/** Public pages only. Account, checkout and auth pages are excluded (and marked noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "about", "trainers", "classes", "schedule", "membership", "shop", "contact", "faq",
    "privacy", "terms", "membership-policy", "cancellation-policy",
    ...trainers.map((t) => `trainers/${t.slug}`),
    ...classTypes.map((c) => `classes/${c.slug}`),
    ...products.map((p) => `shop/${p.slug}`),
  ];
  return paths.map((p) => ({ url: new URL(p, siteUrl).toString(), changeFrequency: p === "schedule" ? "daily" : "weekly", priority: p === "" ? 1 : 0.7 }));
}
