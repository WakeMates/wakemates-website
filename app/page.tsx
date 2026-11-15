import { Features } from "@/components/features";
import { Hero } from "@/components/hero/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Manifesto } from "@/components/manifesto";
import { Marquee } from "@/components/marquee";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Waitlist } from "@/components/waitlist";

export default function Home() {
  return (
    <div className="w-full overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <HowItWorks />
        <Features />
        <Manifesto />
        <Waitlist />
      </main>
      <SiteFooter />
    </div>
  );
}
