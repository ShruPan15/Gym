/**
 * Shop catalogue — SAMPLE products and prices from the brief (integer cents).
 * Stock levels are demonstration values. No nutritional or health claims.
 * All orders are for pickup at Iron Harbor Fitness (no shipping).
 */
import type { ArtVariant } from "@/components/ui/ArtFrame";

export type ProductCategory =
  | "Protein Shakes"
  | "Fitness Nutrition"
  | "Apparel"
  | "Gym Accessories"
  | "Shaker Bottles"
  | "Recovery Accessories";

export interface Variant {
  id: string;
  label: string;
  /** Demo stock at launch; sold quantities are subtracted at runtime. */
  stock: number;
}

export interface Product {
  slug: string;
  name: string;
  category: ProductCategory;
  priceCents: number;
  blurb: string;
  description: string;
  details: string[];
  /** Name of the option, e.g. "Size" or "Colour". Omitted for single-variant products. */
  optionName?: string;
  variants: Variant[];
  /** Counts towards member shop discounts. */
  discountEligible: boolean;
  featured?: boolean;
  image: string;
  art: ArtVariant;
  photo: string;
}

const one = (stock: number): Variant[] => [{ id: "default", label: "Standard", stock }];
const sizes = (stock: Record<string, number>): Variant[] =>
  Object.entries(stock).map(([label, n]) => ({ id: label.toLowerCase(), label, stock: n }));

export const products: Product[] = [
  {
    slug: "chocolate-protein-shake",
    name: "Chocolate Protein Shake",
    category: "Protein Shakes",
    priceCents: 700,
    blurb: "Made fresh at the recovery bar. Order ahead, grab it after training.",
    description:
      "A rich chocolate shake blended fresh at the Protein & Recovery Bar when you collect it. Order ahead and it'll be waiting at the counter after your session.",
    details: ["Blended to order at pickup", "Ask the bar team about ingredients and allergens", "Collect within your chosen pickup window"],
    variants: one(40),
    discountEligible: false,
    featured: true,
    image: "/images/product-shake.webp",
    art: "ember",
    photo: "Chocolate shake",
  },
  {
    slug: "vanilla-protein-shake",
    name: "Vanilla Protein Shake",
    category: "Protein Shakes",
    priceCents: 700,
    blurb: "A smooth vanilla classic, blended fresh at the recovery bar.",
    description: "A smooth vanilla shake blended fresh at the Protein & Recovery Bar when you collect it.",
    details: ["Blended to order at pickup", "Ask the bar team about ingredients and allergens", "Collect within your chosen pickup window"],
    variants: one(40),
    discountEligible: false,
    image: "/images/product-vanilla.webp",
    art: "dusk",
    photo: "Vanilla shake",
  },
  {
    slug: "strawberry-protein-shake",
    name: "Strawberry Protein Shake",
    category: "Protein Shakes",
    priceCents: 700,
    blurb: "Fruity and refreshing, blended fresh at the recovery bar.",
    description: "A fruity strawberry shake blended fresh at the Protein & Recovery Bar when you collect it.",
    details: ["Blended to order at pickup", "Ask the bar team about ingredients and allergens", "Collect within your chosen pickup window"],
    variants: one(6),
    discountEligible: false,
    image: "/images/product-strawberry.webp",
    art: "flare",
    photo: "Strawberry shake",
  },
  {
    slug: "iron-harbor-shaker",
    name: "Iron Harbor Shaker Bottle",
    category: "Shaker Bottles",
    priceCents: 1500,
    blurb: "Leak-resistant shaker in Iron Harbor navy and orange.",
    description: "Our everyday shaker bottle with a screw-on lid and flip cap. Bring it to the bar and we'll fill it for you.",
    details: ["Screw-on lid with flip cap", "Dishwasher safe (top rack)", "Iron Harbor branding"],
    optionName: "Colour",
    variants: [
      { id: "navy", label: "Navy", stock: 25 },
      { id: "orange", label: "Orange", stock: 3 },
    ],
    discountEligible: true,
    featured: true,
    image: "/images/product-shaker.webp",
    art: "tide",
    photo: "Navy shaker",
  },
  {
    slug: "training-tee",
    name: "Iron Harbor Training T-Shirt",
    category: "Apparel",
    priceCents: 2500,
    blurb: "Lightweight, breathable training tee with a relaxed fit.",
    description: "A lightweight training tee in Iron Harbor navy, cut for a relaxed fit that moves with you on the floor and in class.",
    details: ["Relaxed fit", "Machine wash cold", "Size guide available at the front desk"],
    optionName: "Size",
    variants: sizes({ XS: 4, S: 10, M: 12, L: 8, XL: 2, XXL: 0 }),
    discountEligible: true,
    featured: true,
    image: "/images/product-tee.webp",
    art: "dusk",
    photo: "Folded navy tee",
  },
  {
    slug: "resistance-bands",
    name: "Resistance Bands",
    category: "Gym Accessories",
    priceCents: 1800,
    blurb: "Set of three fabric bands: light, medium and heavy.",
    description: "A set of three non-slip fabric loop bands for warm-ups, glute work and mobility. Easy to pack for training at home or on the road.",
    details: ["Three resistance levels", "Fabric loop, non-slip", "Includes carry pouch"],
    variants: one(18),
    discountEligible: true,
    featured: true,
    image: "/images/product-bands.webp",
    art: "flare",
    photo: "Band set",
  },
  {
    slug: "gym-towel",
    name: "Gym Towel",
    category: "Gym Accessories",
    priceCents: 1200,
    blurb: "Quick-dry microfibre towel with an orange trim.",
    description: "A compact, quick-dry microfibre towel that fits in any bag. Navy with an Iron Harbor orange trim.",
    details: ["Quick-dry microfibre", "Compact size for the gym floor", "Machine washable"],
    variants: one(30),
    discountEligible: true,
    image: "/images/product-towel.webp",
    art: "tide",
    photo: "Folded towel",
  },
  {
    slug: "lifting-gloves",
    name: "Lifting Gloves",
    category: "Gym Accessories",
    priceCents: 2200,
    blurb: "Padded palm gloves with wrist straps for a secure grip.",
    description: "Padded lifting gloves with adjustable wrist straps. Try a size at the front desk when you collect them.",
    details: ["Padded palm", "Adjustable wrist strap", "Exchange size at pickup if needed"],
    optionName: "Size",
    variants: sizes({ S: 5, M: 8, L: 6, XL: 0 }),
    discountEligible: true,
    image: "/images/product-gloves.webp",
    art: "ember",
    photo: "Lifting gloves",
  },
  {
    slug: "gym-duffel-bag",
    name: "Gym Duffel Bag",
    category: "Gym Accessories",
    priceCents: 3900,
    blurb: "Roomy navy duffel with shoe pocket and shoulder strap.",
    description: "A roomy duffel bag with a separate shoe pocket, shoulder strap and orange zip pulls.",
    details: ["Separate shoe compartment", "Padded shoulder strap", "Water-resistant base"],
    variants: one(0),
    discountEligible: true,
    image: "/images/product-duffel.webp",
    art: "tide",
    photo: "Navy duffel",
  },
  {
    slug: "training-water-bottle",
    name: "Training Water Bottle",
    category: "Recovery Accessories",
    priceCents: 1800,
    blurb: "Insulated steel bottle that keeps water cold through your session.",
    description: "A double-wall insulated stainless steel bottle with a carry loop lid. Refill stations are next to the cardio deck.",
    details: ["Double-wall insulated", "Stainless steel", "Carry loop lid"],
    variants: one(14),
    discountEligible: true,
    image: "/images/product-bottle.webp",
    art: "dusk",
    photo: "Water bottle",
  },
];

export const shopSettings = {
  /** Placeholder sales-tax rate until the client confirms (applied after discounts). */
  taxRate: 0.0625,
  taxLabel: "Sales tax (6.25%, placeholder)",
  /** Orders are ready for pickup this long after they're placed (demo rule). */
  readyAfterMinutes: 120,
  /** Orders are held at the front desk for this many days once ready. */
  holdDays: 7,
  maxQtyPerLine: 10,
  lowStockAt: 5,
};

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productCategories = [...new Set(products.map((p) => p.category))];
