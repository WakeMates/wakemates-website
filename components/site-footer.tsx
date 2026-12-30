import Link from "next/link";
import { LogoMark } from "@/components/ui/logo";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="band border-t border-line bg-cream pt-16 pb-10">
      <div className="wrap flex flex-col gap-12">
        <div className="flex flex-wrap justify-between gap-10">
          <div className="flex max-w-[320px] flex-col gap-3">
            <span className="flex items-center gap-3">
              <LogoMark size={40} gradientId="wm-logo-footer" />
              <span className="font-display text-[28px] font-extrabold tracking-[-0.03em]">wakemates</span>
            </span>
            <span className="text-[15px] leading-[1.6] text-mauve">
              Home of SunVo, the social alarm clock. Made in California, USA.
            </span>
          </div>
          <div className="flex flex-wrap gap-14">
            <div className="flex flex-col gap-3">
              <FooterHeading>Contact</FooterHeading>
              <a href={`mailto:${site.supportEmail}`} className="text-[15px] font-medium">
                {site.supportEmail}
              </a>
              <Link href={site.aboutUrl} className="text-[15px] font-medium">
                About us
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <FooterHeading>Legal</FooterHeading>
              <Link href="/privacy" className="text-[15px] font-medium">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-[15px] font-medium">
                Terms of Service
              </Link>
              <Link href="/support" className="text-[15px] font-medium">
                Support
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <FooterHeading>Socials</FooterHeading>
              <div className="flex max-w-[320px] flex-wrap gap-2">
                {site.socials.map((s) => (
                  <a key={s.label} className="badge" href={s.href}>
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-6 text-[13px] text-mauve">
          <span>© 2026 WakeMates. All rights reserved.</span>
          <a href="#top" className="text-mauve">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: string }) {
  return <span className="text-xs font-bold tracking-[0.08em] text-mauve uppercase">{children}</span>;
}
