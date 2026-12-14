import widths from "@/config/imageWidths.json";
import { asset } from "./asset";

/** Builds src/srcSet for an image in /public/images using the generated 480px variants. */
export function responsive(src: string) {
  const name = src.split("/").pop() ?? "";
  const w = (widths as Record<string, number>)[name];
  if (!src.startsWith("/images/") || !w || w <= 560) return { src: asset(src) };
  return { src: asset(src), srcSet: `${asset(src.replace(/\.webp$/, "-480.webp"))} 480w, ${asset(src)} ${w}w` };
}
