/**
 * Demonstration content. Everything here is SAMPLE data and is meant
 * to be replaced once the client confirms real details.
 * Prices are stored in integer cents.
 */
import type { ArtVariant } from "@/components/ui/ArtFrame";

export type Difficulty = "Beginner" | "All Levels" | "Intermediate" | "Advanced";

export type PlanId = "basic" | "plus" | "elite";

export interface Plan {
  id: PlanId;
  name: string;
  priceCents: number;
  pitch: string;
  benefits: string[];
  shopDiscountPct: number;
  includesGroupClasses: boolean;
  recommended?: boolean;
}

export const plans: Plan[] = [
  {
    id: "basic",
    name: "Basic",
    priceCents: 2900,
    pitch: "For independent training on your own schedule.",
    benefits: [
      "Gym access during standard hours",
      "Strength and cardio equipment",
      "Locker room access",
      "Personal member dashboard",
      "Group classes available separately",
    ],
    shopDiscountPct: 0,
    includesGroupClasses: false,
  },
  {
    id: "plus",
    name: "Plus",
    priceCents: 4900,
    pitch: "Variety, flexibility and group training.",
    benefits: [
      "Everything in Basic",
      "Standard group fitness classes",
      "Online class booking",
      "Additional training zones",
      "10% off eligible shop items",
    ],
    shopDiscountPct: 10,
    includesGroupClasses: true,
    recommended: true,
  },
  {
    id: "elite",
    name: "Elite",
    priceCents: 7900,
    pitch: "The complete, premium Iron Harbor experience.",
    benefits: [
      "Everything in Plus",
      "Priority class booking",
      "1 personal training session / month",
      "Premium fitness classes included",
      "15% off eligible shop items",
    ],
    shopDiscountPct: 15,
    includesGroupClasses: true,
  },
];

export interface ClassType {
  slug: string;
  name: string;
  category: "Strength" | "Cardio" | "Mind & Body" | "Combat";
  blurb: string;
  durationMin: number;
  difficulty: Difficulty;
  art: ArtVariant;
  photo: string;
  image?: string;
}

export const classTypes: ClassType[] = [
  {
    slug: "strength-training",
    image: "/images/class-strength.webp",
    name: "Strength Training",
    category: "Strength",
    blurb: "Coached barbell and dumbbell work that builds real, usable strength.",
    durationMin: 45,
    difficulty: "All Levels",
    art: "ember",
    photo: "Athlete mid-squat, low angle, warm rim light",
  },
  {
    slug: "hiit",
    image: "/images/class-hiit.webp",
    name: "HIIT",
    category: "Cardio",
    blurb: "Short, sharp intervals that leave you energised — not flattened.",
    durationMin: 30,
    difficulty: "Intermediate",
    art: "flare",
    photo: "Burpee mid-air, motion blur, orange haze",
  },
  {
    slug: "yoga-mobility",
    image: "/images/class-yoga.webp",
    name: "Yoga & Mobility",
    category: "Mind & Body",
    blurb: "Restore range of motion, breathe deeper and move without stiffness.",
    durationMin: 60,
    difficulty: "Beginner",
    art: "dusk",
    photo: "Low lunge stretch, soft side light, calm",
  },
  {
    slug: "indoor-cycling",
    image: "/images/class-cycling.webp",
    name: "Indoor Cycling",
    category: "Cardio",
    blurb: "Rhythm-driven rides with coached climbs and sprint intervals.",
    durationMin: 45,
    difficulty: "All Levels",
    art: "tide",
    photo: "Cycling studio, riders in silhouette, streak lights",
  },
  {
    slug: "functional-fitness",
    image: "/images/class-functional.webp",
    name: "Functional Fitness",
    category: "Strength",
    blurb: "Carry, push, pull and hinge — strength for everyday life.",
    durationMin: 45,
    difficulty: "Intermediate",
    art: "ember",
    photo: "Kettlebell swing, blurred arc of motion",
  },
  {
    slug: "boxing-conditioning",
    image: "/images/class-boxing.webp",
    name: "Boxing & Conditioning",
    category: "Combat",
    blurb: "Pad work, footwork and conditioning rounds. No experience needed.",
    durationMin: 60,
    difficulty: "All Levels",
    art: "flare",
    photo: "Gloved jab toward camera, sweat spray backlit",
  },
];

export interface Trainer {
  slug: string;
  name: string;
  specialty: string;
  intro: string;
  photo: string;
  art: ArtVariant;
  image?: string;
}

export const trainers: Trainer[] = [
  {
    slug: "maya-okafor",
    image: "/images/trainer-1.webp",
    name: "Maya Okafor",
    specialty: "Strength & Conditioning",
    intro: "Helps first-timers fall in love with the barbell.",
    photo: "Portrait, arms crossed, warm key light",
    art: "ember",
  },
  {
    slug: "daniel-reyes",
    image: "/images/trainer-2.webp",
    name: "Daniel Reyes",
    specialty: "Boxing & HIIT",
    intro: "High energy, sharp technique, zero ego.",
    photo: "Portrait with wraps, side light",
    art: "tide",
  },
  {
    slug: "priya-shah",
    image: "/images/trainer-3.webp",
    name: "Priya Shah",
    specialty: "Yoga & Mobility",
    intro: "Moves you better so you can train longer.",
    photo: "Portrait, seated, soft daylight",
    art: "dusk",
  },
  {
    slug: "jordan-lee",
    image: "/images/trainer-4.webp",
    name: "Jordan Lee",
    specialty: "Functional Fitness",
    intro: "Builds strength you'll use outside the gym.",
    photo: "Portrait holding kettlebell, moody",
    art: "flare",
  },
];

export interface Product {
  slug: string;
  name: string;
  category: string;
  priceCents: number;
  art: ArtVariant;
  photo: string;
  options?: string;
  image?: string;
}

export const featuredProducts: Product[] = [
  {
    slug: "chocolate-protein-shake",
    image: "/images/product-shake.webp",
    name: "Chocolate Protein Shake",
    category: "Protein Shakes",
    priceCents: 700,
    art: "ember",
    photo: "Shake cup on bar counter, condensation",
    options: "3 flavours",
  },
  {
    slug: "iron-harbor-shaker",
    image: "/images/product-shaker.webp",
    name: "Iron Harbor Shaker Bottle",
    category: "Shaker Bottles",
    priceCents: 1500,
    art: "tide",
    photo: "Navy shaker, orange logo, studio shot",
  },
  {
    slug: "training-tee",
    image: "/images/product-tee.webp",
    name: "Iron Harbor Training T-Shirt",
    category: "Apparel",
    priceCents: 2500,
    art: "dusk",
    photo: "Folded tee flat-lay, navy",
    options: "XS – XXL",
  },
  {
    slug: "resistance-bands",
    image: "/images/product-bands.webp",
    name: "Resistance Bands",
    category: "Gym Accessories",
    priceCents: 1800,
    art: "flare",
    photo: "Band set coiled, top-down",
  },
];

export const facilities: { name: string; photo: string; art: ArtVariant; image?: string }[] = [
  { name: "Strength Floor", image: "/images/facility-strength.webp", photo: "Racks & platforms, wide angle", art: "ember" },
  { name: "Cardio Deck", image: "/images/facility-cardio.webp", photo: "Treadmill row, dawn light", art: "tide" },
  { name: "Functional Zone", image: "/images/facility-functional.webp", photo: "Turf lane, sled, ropes", art: "flare" },
  { name: "Group Studio", image: "/images/facility-studio.webp", photo: "Studio with class mid-session", art: "dusk" },
  { name: "Locker Rooms", image: "/images/facility-lockers.webp", photo: "Clean timber lockers, calm", art: "tide" },
  { name: "Protein & Recovery Bar", image: "/images/facility-bar.webp", photo: "Bar counter, shakes, neon", art: "ember" },
];

/** Clearly-labelled sample testimonials — NOT real customer reviews. */
export const sampleTestimonials = [
  {
    quote:
      "I walked in nervous and walked out with a plan. Nobody made me feel like a beginner — even though I was one.",
    who: "Sample member · Plus",
  },
  {
    quote:
      "The coaching is sharp without being intimidating. I finally understand why I'm doing each lift.",
    who: "Sample member · Elite",
  },
  {
    quote:
      "Booking a 6 AM class from my phone, then grabbing a shake on the way out — that's my week sorted.",
    who: "Sample member · Plus",
  },
];

export const formatPrice = (cents: number) =>
  `$${(cents / 100).toFixed(cents % 100 === 0 ? 0 : 2)}`;
