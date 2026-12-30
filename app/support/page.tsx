import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const TITLE = "SunVo Support";
const DESCRIPTION = "Get help with SunVo, report a problem or a person, or delete your account.";

export const metadata: Metadata = {
  title: "Support",
  description: DESCRIPTION,
  alternates: { canonical: "/support" },
  // Setting openGraph here replaces the inherited one, so point at the shared card explicitly.
  openGraph: {
    title: "SunVo Support · WakeMates",
    description: DESCRIPTION,
    url: "/support",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
};

const LINK_CLASS = "font-medium underline decoration-orange underline-offset-4";

export default function SupportPage() {
  return (
    <main>
      <section
        id="top"
        className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--cream)_0%,var(--tint)_100%)] pt-24 pb-16"
      >
        <Reveal className="wrap flex flex-col items-start gap-6">
          <span className="badge">
            <span className="glow-dot h-2 w-2 rounded-full bg-orange" />
            support
          </span>
          <h1 className="display m-0 text-[clamp(40px,5.4vw,76px)] leading-[0.95]">{TITLE}</h1>
        </Reveal>
      </section>

      <section className="band bg-cream pb-32">
        <div className="wrap">
          <article className="card mx-auto max-w-[880px] p-[clamp(24px,5vw,64px)]">
            <div className="flex flex-col gap-5 text-[16px] leading-[1.7] text-plum-2">
              <p className="m-0">
                Need help with SunVo? Email us at{" "}
                <a href={`mailto:${site.supportEmail}`} className={LINK_CLASS}>
                  {site.supportEmail}
                </a>{" "}
                and we&apos;ll get back to you as soon as we can.
              </p>

              <h2 className="feat-title mt-8 text-plum">Report a problem</h2>
              <p className="m-0">
                Tell us what happened, what iPhone you have, and your iOS version. A screenshot helps too.
              </p>

              <h2 className="feat-title mt-8 text-plum">Report a person or message</h2>
              <p className="m-0">
                If someone is bothering you or sends you something harmful, email us their username and what happened.
              </p>

              <h2 className="feat-title mt-8 text-plum">Delete your account</h2>
              <p className="m-0">
                In the app, go to Me &gt; Account &gt; Delete Account. If you can&apos;t get into the app, email us from
                the address you signed up with.
              </p>

              <h2 className="feat-title mt-8 text-plum">Policies</h2>
              <p className="m-0">
                Read our{" "}
                <Link href="/terms" className={LINK_CLASS}>
                  Terms
                </Link>{" "}
                and our{" "}
                <Link href="/privacy" className={LINK_CLASS}>
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
