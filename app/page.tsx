import { Features } from "@/components/features";
import { Hero } from "@/components/hero/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Manifesto } from "@/components/manifesto";
import { Marquee } from "@/components/marquee";
import { Waitlist } from "@/components/waitlist";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <HowItWorks />
      <Features />
      <Manifesto />
      <Waitlist />
    </main>
  );
}
