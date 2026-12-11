/**
 * Class types offered at Iron Harbor Fitness — SAMPLE content.
 * `tier` drives membership eligibility (see plans.ts).
 */
import type { ArtVariant } from "@/components/ui/ArtFrame";
import type { ClassTier } from "./plans";

export type Difficulty = "Beginner" | "All Levels" | "Intermediate" | "Advanced";
export type ClassCategory = "Strength" | "Cardio" | "Mind & Body" | "Combat";

export interface ClassType {
  slug: string;
  name: string;
  category: ClassCategory;
  tier: ClassTier;
  blurb: string;
  description: string;
  durationMin: number;
  difficulty: Difficulty;
  /** 1 = low, 2 = moderate, 3 = high */
  intensity: 1 | 2 | 3;
  trainerSlugs: string[];
  youWill: string[];
  bring: string[];
  image: string;
  art: ArtVariant;
  photo: string;
}

export const intensityLabel = { 1: "Low", 2: "Moderate", 3: "High" } as const;

export const classCategories: ClassCategory[] = ["Strength", "Cardio", "Mind & Body", "Combat"];

export const classTypes: ClassType[] = [
  {
    slug: "strength-training",
    name: "Strength Training",
    category: "Strength",
    tier: "standard",
    blurb: "Coached barbell and dumbbell work that builds real, usable strength.",
    description:
      "A structured session built around the big lifts — squat, hinge, press and pull. Your coach sets the plan, teaches the technique and helps you choose the right weight, so you get stronger week after week without guessing.",
    durationMin: 45,
    difficulty: "All Levels",
    intensity: 2,
    trainerSlugs: ["maya-okafor"],
    youWill: ["Learn safe technique for the main lifts", "Follow a progressive weekly plan", "Train in a small, coached group"],
    bring: ["Training shoes with a flat sole", "Water bottle", "Towel"],
    image: "/images/class-strength.webp",
    art: "ember",
    photo: "Athlete mid-squat, low angle",
  },
  {
    slug: "hiit",
    name: "HIIT",
    category: "Cardio",
    tier: "standard",
    blurb: "Short, sharp intervals that leave you energised, not flattened.",
    description:
      "High-intensity intervals using bodyweight, kettlebells and the rower. Every move has an easier and a harder option, so you work at your own edge while the group keeps the energy high.",
    durationMin: 30,
    difficulty: "Intermediate",
    intensity: 3,
    trainerSlugs: ["daniel-reyes"],
    youWill: ["Build conditioning in 30 minutes", "Choose the option that suits you", "Finish with a guided cool-down"],
    bring: ["Supportive trainers", "Water bottle", "Towel"],
    image: "/images/class-hiit.webp",
    art: "flare",
    photo: "Burpee mid-air, motion blur",
  },
  {
    slug: "yoga",
    name: "Yoga",
    category: "Mind & Body",
    tier: "standard",
    blurb: "Flowing sequences to build balance, breath and calm strength.",
    description:
      "A steady flow that links breath and movement. Expect standing balances, gentle strength work and plenty of time to slow down. New to yoga? Your coach will offer simple alternatives throughout.",
    durationMin: 60,
    difficulty: "Beginner",
    intensity: 1,
    trainerSlugs: ["priya-shah"],
    youWill: ["Improve balance and flexibility", "Practise breathing that helps you recover", "Leave feeling calmer"],
    bring: ["Comfortable clothing", "Water bottle", "Mats are provided"],
    image: "/images/hero-yoga.webp",
    art: "dusk",
    photo: "Low lunge, warm light",
  },
  {
    slug: "pilates",
    name: "Pilates",
    category: "Mind & Body",
    tier: "premium",
    blurb: "Controlled mat work for a stronger core and better posture.",
    description:
      "Slow, precise movements that build deep core strength and body awareness. A great complement to lifting and running, and gentle enough for anyone returning to exercise.",
    durationMin: 45,
    difficulty: "All Levels",
    intensity: 1,
    trainerSlugs: ["priya-shah"],
    youWill: ["Strengthen your core and back", "Improve posture and control", "Move with more awareness"],
    bring: ["Grip socks (optional)", "Water bottle", "Mats are provided"],
    image: "/images/class-pilates.webp",
    art: "dusk",
    photo: "Mat Pilates side plank",
  },
  {
    slug: "indoor-cycling",
    name: "Indoor Cycling",
    category: "Cardio",
    tier: "standard",
    blurb: "Rhythm-driven rides with coached climbs and sprint intervals.",
    description:
      "A coached ride set to music, with climbs, sprints and recovery sections. You control your own resistance, so a first-timer and a seasoned rider can share the same class.",
    durationMin: 45,
    difficulty: "All Levels",
    intensity: 2,
    trainerSlugs: ["jordan-lee"],
    youWill: ["Build endurance on a low-impact bike", "Ride to the beat", "Track your effort, not your neighbour's"],
    bring: ["Padded shorts (optional)", "Water bottle", "Towel"],
    image: "/images/class-cycling.webp",
    art: "tide",
    photo: "Cycling studio, streak lights",
  },
  {
    slug: "boxing-conditioning",
    name: "Boxing & Conditioning",
    category: "Combat",
    tier: "premium",
    blurb: "Pad work, footwork and conditioning rounds. No experience needed.",
    description:
      "Learn the basics of stance, footwork and combinations, then put them to work on pads and bags between conditioning rounds. Non-contact, beginner-friendly and seriously fun.",
    durationMin: 60,
    difficulty: "All Levels",
    intensity: 3,
    trainerSlugs: ["daniel-reyes"],
    youWill: ["Learn boxing fundamentals", "Work pads with a partner", "Build full-body conditioning"],
    bring: ["Hand wraps (loan pairs available)", "Water bottle", "Towel"],
    image: "/images/class-boxing.webp",
    art: "flare",
    photo: "Gloved jab, sweat spray",
  },
  {
    slug: "functional-fitness",
    name: "Functional Fitness",
    category: "Strength",
    tier: "standard",
    blurb: "Carry, push, pull and hinge — strength for everyday life.",
    description:
      "Kettlebells, sleds, ropes and carries in a circuit built around how you move in real life. Expect variety, teamwork and strength that shows up outside the gym.",
    durationMin: 45,
    difficulty: "Intermediate",
    intensity: 2,
    trainerSlugs: ["jordan-lee"],
    youWill: ["Train movement patterns you use daily", "Use kettlebells, sleds and ropes", "Work in pairs and small teams"],
    bring: ["Training shoes", "Water bottle", "Towel"],
    image: "/images/class-functional.webp",
    art: "ember",
    photo: "Kettlebell swing",
  },
  {
    slug: "core-mobility",
    name: "Core & Mobility",
    category: "Mind & Body",
    tier: "standard",
    blurb: "Open up tight hips and shoulders and build a resilient core.",
    description:
      "A recovery-focused session mixing mobility drills, stretching and core stability. Ideal after a heavy training week, or as a gentle way to start.",
    durationMin: 30,
    difficulty: "Beginner",
    intensity: 1,
    trainerSlugs: ["priya-shah", "maya-okafor"],
    youWill: ["Improve hip and shoulder mobility", "Build core stability", "Recover between harder sessions"],
    bring: ["Comfortable clothing", "Water bottle", "Mats are provided"],
    image: "/images/class-yoga.webp",
    art: "dusk",
    photo: "Mobility lunge, window light",
  },
];

export const classBySlug = (slug: string) => classTypes.find((c) => c.slug === slug);
