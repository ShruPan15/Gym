import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtFrame } from "@/components/ui/ArtFrame";
import { Breadcrumbs } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/shop/ProductCard";
import { BuyBox } from "@/components/shop/BuyBox";
import { productBySlug, products } from "@/config/products";

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  return p ? { title: p.name, description: p.blurb } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const related = [...products.filter((o) => o.slug !== p.slug && o.category === p.category), ...products.filter((o) => o.slug !== p.slug && o.category !== p.category)].slice(0, 4);

  return (
    <>
      <section className="bg-navy-950 pb-8 pt-28 sm:pt-32">
        <div className="container-x">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Shop", href: "/shop" }, { label: p.name }]} />
        </div>
      </section>
      <section className="bg-off-white py-10 sm:py-14">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ArtFrame src={p.image} variant={p.art} note={p.photo} alt={p.name} priority className="aspect-square rounded-[20px]" />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="text-sm font-semibold text-orange-600">{p.category}</p>
            <h1 className="display mt-2 text-[clamp(44px,5vw,72px)] text-navy">{p.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-charcoal/85">{p.description}</p>
            <BuyBox slug={p.slug} />
            <h2 className="mt-10 font-semibold text-navy">Details</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] text-charcoal/80">
              {p.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
          </div>
        </div>
      </section>
      <section aria-labelledby="related-title" className="bg-white py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="You might also like" title={<span id="related-title">More from</span>} accent="the shop." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => <li key={r.slug}><ProductCard p={r} /></li>)}
          </ul>
        </div>
      </section>
    </>
  );
}
