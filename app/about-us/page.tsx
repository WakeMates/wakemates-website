import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Mic, Sunrise, Users } from "@/components/ui/icons";
import { LogoGlyph, LogoMark } from "@/components/ui/logo";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const MISSION =
  "WakeMates is on a mission to turn the solitary buzz of an alarm into a shared social celebration. By connecting friends through personalized audio messages, we encourage a positive start to the day and foster meaningful human connection from the very first minute.";

export const metadata: Metadata = {
  title: "About us",
  description: MISSION,
  alternates: { canonical: "/about-us" },
  // Setting openGraph here replaces the inherited one, so point at the shared card explicitly.
  openGraph: {
    title: "About us · WakeMates",
    description: MISSION,
    url: "/about-us",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
};

const STEPS: Array<{ label: string; title: string; text: string; icon: ReactNode }> = [
  {
    label: "registration",
    title: "sync & connect.",
    text: "Download SunVo and sync your contacts. Building your network of friends is the first step to turning boring alarms into social wake-up calls.",
    icon: <Users />,
  },
  {
    label: "creation",
    title: "record audio messages.",
    text: "Don't just set an alarm. Record a personalized audio note for your friends or set one for yourself to ensure you wake up with a familiar voice.",
    icon: <Mic />,
  },
  {
    label: "action",
    title: "rise and sync.",
    text: "Wake up to surprise messages from your circle. Beat the snooze button and start your mornings connected to the people who matter most.",
    icon: <Sunrise />,
  },
];

export default function AboutPage() {
  return (
    <main>
      {/* Mission */}
      <section
        id="top"
        className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--cream)_0%,var(--tint)_55%,var(--peach)_100%)] pt-24 pb-28"
      >
        <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] items-center gap-14">
          <Reveal className="flex min-w-0 flex-col items-start gap-7">
            <span className="badge">
              <span className="glow-dot h-2 w-2 rounded-full bg-orange" />
              about us
            </span>
            <h1 className="display m-0 text-[clamp(48px,6.6vw,96px)] leading-[0.92]">
              waking up should be the best part of your day.
            </h1>
            <p className="lead max-w-[560px] text-[19px] text-plum">{MISSION}</p>
            <p className="lead max-w-[560px]">Join us in making mornings vibrant, social, and full of life.</p>
          </Reveal>

          <Reveal delay={0.15} className="flex min-w-0 justify-center">
            <div className="float-a relative">
              <div
                aria-hidden="true"
                className="absolute -inset-16 rounded-full bg-[radial-gradient(circle,rgba(255,196,0,0.45),transparent_65%)]"
              />
              <LogoMark
                size={280}
                gradientId="wm-logo-about"
                className="relative block max-w-[70vw] drop-shadow-[0_40px_60px_rgba(255,122,0,0.45)]"
                style={{ height: "auto" }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Steps */}
      <section className="band bg-cream py-32">
        <div className="wrap flex flex-col gap-14">
          <Reveal className="flex flex-col items-start gap-5">
            <span className="badge">how it works</span>
            <h2 className="display m-0 max-w-[820px] text-[clamp(40px,5vw,72px)] leading-[0.98]">
              from contacts to a chorus of good mornings.
            </h2>
          </Reveal>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
            {STEPS.map((step, i) => (
              <Reveal key={step.label} delay={i * 0.12} className="h-full">
                <article className="card lift flex h-full flex-col gap-6 p-8">
                  <div className="flex items-center justify-between">
                    <span className="big-num text-[72px]">{String(i + 1).padStart(2, "0")}</span>
                    <span className="feat-icon">{step.icon}</span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-bold tracking-[0.08em] text-mauve uppercase">{step.label}</span>
                    <h3 className="feat-title">{step.title}</h3>
                    <p className="feat-text">{step.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action, styled like the app icon */}
      <section className="band bg-cream pb-32">
        <Reveal className="wrap">
          <div className="relative overflow-hidden rounded-[48px] bg-[image:var(--brand-gradient)] px-[clamp(28px,6vw,80px)] py-[clamp(48px,8vw,96px)] shadow-[0_40px_80px_-40px_rgba(255,122,0,0.6)]">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 -right-16 h-[560px] w-[560px] -translate-y-1/2 text-white opacity-90 max-md:hidden"
            >
              <LogoGlyph />
            </svg>
            <div className="relative flex max-w-[560px] flex-col items-start gap-7">
              <h2 className="display m-0 text-[clamp(36px,4.6vw,64px)] leading-[0.96]">
                make mornings vibrant, social, and full of life.
              </h2>
              <p className="m-0 text-lg leading-[1.6] font-medium">
                SunVo, our first app, is coming to iPhone first. Get on the list and we&apos;ll let you know the moment it&apos;s
                ready.
              </p>
              <Link className="btn btn-outline border-white/70 bg-white/85" href="/#waitlist">
                Join the waitlist
                <ArrowRight className="arrow" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
