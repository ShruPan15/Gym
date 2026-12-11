"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { PackageSearch, Search, X } from "lucide-react";
import { productCategories, products, type ProductCategory } from "@/config/products";
import { useCart } from "@/lib/cart";
import { productInStock } from "@/lib/shop/inventory";
import { ProductCard } from "./ProductCard";

const priceRanges = [
  { id: "", label: "Any price", test: () => true },
  { id: "u10", label: "Under $10", test: (c: number) => c < 1000 },
  { id: "10-25", label: "$10 – $25", test: (c: number) => c >= 1000 && c <= 2500 },
  { id: "o25", label: "Over $25", test: (c: number) => c > 2500 },
] as const;
type Sort = "featured" | "price-asc" | "price-desc" | "name";

export function ShopCatalog() {
  const { stockVersion } = useCart();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"" | ProductCategory>("");
  const [price, setPrice] = useState<(typeof priceRanges)[number]["id"]>("");
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const range = priceRanges.find((r) => r.id === price)!;
    const out = products.filter(
      (p) =>
        (!cat || p.category === cat) &&
        range.test(p.priceCents) &&
        (!inStock || productInStock(p)) &&
        (!term || `${p.name} ${p.category} ${p.blurb}`.toLowerCase().includes(term)),
    );
    if (sort === "price-asc") out.sort((a, b) => a.priceCents - b.priceCents);
    if (sort === "price-desc") out.sort((a, b) => b.priceCents - a.priceCents);
    if (sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") out.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, cat, price, sort, inStock, stockVersion]);

  const reset = () => {
    setQ("");
    setCat("");
    setPrice("");
    setInStock(false);
  };
  const sel = "h-11 rounded-xl border border-navy/15 bg-white px-3 text-[15px] text-navy focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/20";

  return (
    <div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto] lg:items-center">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search shakes, apparel, accessories…"
            className="h-12 w-full rounded-full border border-navy/15 bg-white pl-11 pr-11 text-[16px] text-navy placeholder:text-muted/70 focus:border-orange focus:outline-none focus:ring-4 focus:ring-orange/20"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-off-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <span className="whitespace-nowrap">Price</span>
          <select className={sel} value={price} onChange={(e) => setPrice(e.target.value as typeof price)}>
            {priceRanges.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold text-navy">
          <span className="whitespace-nowrap">Sort by</span>
          <select className={sel} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name A–Z</option>
          </select>
        </label>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-navy">
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-5 w-5 accent-[#0b1728]" />
          In stock only
        </label>
      </div>

      <div role="group" aria-label="Filter by category" className="mt-5 flex flex-wrap gap-2">
        {(["", ...productCategories] as const).map((c) => (
          <button
            key={c || "all"}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={clsx(
              "inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition",
              cat === c ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-navy/10 hover:ring-navy/40",
            )}
          >
            {cat === c && <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />}
            {c || "All products"}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted" aria-live="polite">{list.length} product{list.length === 1 ? "" : "s"}</p>
      {list.length === 0 ? (
        <div className="mt-4 rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-white p-10 text-center">
          <PackageSearch className="mx-auto h-9 w-9 text-orange-600" aria-hidden />
          <p className="mt-3 text-lg font-semibold text-navy">No products match{q ? ` “${q}”` : ""}.</p>
          <p className="mt-1 text-muted">Try a different search or clear your filters.</p>
          <button type="button" onClick={reset} className="mt-5 font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">Clear search and filters</button>
        </div>
      ) : (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <li key={p.slug}><ProductCard p={p} /></li>
          ))}
        </ul>
      )}
    </div>
  );
}
