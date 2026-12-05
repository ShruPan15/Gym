import { Hero, Marquee } from "@/components/home/Hero";
import { ValueProps, Welcome } from "@/components/home/ValueWelcome";
import { Classes } from "@/components/home/Classes";
import { Membership, Trainers } from "@/components/home/MembershipTrainers";
import { Facilities, FinalCta, Shop, Testimonials } from "@/components/home/FacilitiesShop";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ValueProps />
      <Welcome />
      <Classes />
      <Membership />
      <Trainers />
      <Facilities />
      <Shop />
      <Testimonials />
      <FinalCta />
    </>
  );
}
