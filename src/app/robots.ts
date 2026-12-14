import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";

export const dynamic = "force-static";

const base = new URL(siteUrl).pathname.replace(/\/$/, "");
const privatePaths = ["/dashboard", "/checkout", "/cart", "/membership/checkout", "/membership/confirmation", "/orders", "/login", "/signup", "/forgot-password", "/reset-password"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: privatePaths.map((p) => base + p) },
    sitemap: new URL("sitemap.xml", siteUrl).toString(),
  };
}
