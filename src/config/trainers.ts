/**
 * SAMPLE trainer profiles for demonstration. Names, photos (AI-generated) and
 * bios are placeholders. Experience and qualifications are intentionally left
 * empty until the client confirms real credentials.
 */
import type { ArtVariant } from "@/components/ui/ArtFrame";

export interface Trainer {
  slug: string;
  name: string;
  specialty: string;
  intro: string;
  bio: string[];
  focus: string[];
  philosophy: string;
  /** Confirmed years of experience — null until provided. */
  experienceYears: number | null;
  /** Confirmed certifications — empty until provided. */
  qualifications: string[];
  image: string;
  art: ArtVariant;
  photo: string;
}

export const trainers: Trainer[] = [
  {
    slug: "maya-okafor",
    name: "Maya Okafor",
    specialty: "Strength & Conditioning",
    intro: "Helps first-timers fall in love with the barbell.",
    bio: [
      "Maya coaches the strength floor and leads Strength Training and Core & Mobility classes. She's at her best with people who've never lifted before and aren't sure where to start.",
      "Her sessions are structured, patient and progressive: clear cues, sensible weights and steady wins you can feel week to week.",
    ],
    focus: ["Barbell technique", "Beginner strength programmes", "Progressive overload", "Core stability"],
    philosophy: "Strength isn't about the number on the bar. It's showing up, moving well and getting a little better each week.",
    experienceYears: null,
    qualifications: [],
    image: "/images/trainer-1.webp",
    art: "ember",
    photo: "Portrait, arms crossed",
  },
  {
    slug: "daniel-reyes",
    name: "Daniel Reyes",
    specialty: "Boxing & HIIT",
    intro: "High energy, sharp technique, zero ego.",
    bio: [
      "Daniel runs Boxing & Conditioning and HIIT. He brings big energy to every class, but keeps a close eye on form so the intensity never costs you good technique.",
      "Expect clear combinations, smart rest and a room that feels like a team by the final round.",
    ],
    focus: ["Boxing fundamentals", "Footwork and combinations", "Interval conditioning", "Group motivation"],
    philosophy: "Hard work should feel good. We push together, we recover together, and nobody gets left behind.",
    experienceYears: null,
    qualifications: [],
    image: "/images/trainer-2.webp",
    art: "tide",
    photo: "Portrait with wraps",
  },
  {
    slug: "priya-shah",
    name: "Priya Shah",
    specialty: "Yoga & Mobility",
    intro: "Moves you better so you can train longer.",
    bio: [
      "Priya leads Yoga, Pilates and Core & Mobility. Her classes are calm, precise and welcoming, whether you're stiff from desk work or recovering from a heavy training block.",
      "She focuses on breath, control and range of motion that carries over to everything else you do.",
    ],
    focus: ["Yoga flow", "Mat Pilates", "Mobility and flexibility", "Breathwork and recovery"],
    philosophy: "Mobility is the quiet foundation of strength. Move well first, and everything else gets easier.",
    experienceYears: null,
    qualifications: [],
    image: "/images/trainer-3.webp",
    art: "dusk",
    photo: "Portrait, seated",
  },
  {
    slug: "jordan-lee",
    name: "Jordan Lee",
    specialty: "Functional Fitness",
    intro: "Builds strength you'll use outside the gym.",
    bio: [
      "Jordan coaches Functional Fitness and Indoor Cycling. His sessions are varied and practical: carries, sleds, kettlebells and rides that build real-world fitness.",
      "He's especially good at helping members over 40 train hard while staying healthy.",
    ],
    focus: ["Kettlebell training", "Functional movement", "Endurance cycling", "Training for longevity"],
    philosophy: "Train for the life you want to live. Lift the groceries, climb the stairs, play with the kids — and feel strong doing it.",
    experienceYears: null,
    qualifications: [],
    image: "/images/trainer-4.webp",
    art: "flare",
    photo: "Portrait with kettlebell",
  },
];

export const trainerBySlug = (slug: string) => trainers.find((t) => t.slug === slug);
