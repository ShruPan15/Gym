/**
 * Demonstration content. Everything here is SAMPLE data and is meant
 * to be replaced once the client confirms real details.
 * Prices are stored in integer cents.
 */
import type { ArtVariant } from "@/components/ui/ArtFrame";

export * from "./plans";
export * from "./classes";
export * from "./trainers";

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
