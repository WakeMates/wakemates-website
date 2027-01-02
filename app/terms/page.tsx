import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const TITLE = "SunVo Terms of Service";
const DESCRIPTION = "The terms that govern your use of SunVo.";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: DESCRIPTION,
  alternates: { canonical: "/terms" },
  // Setting openGraph here replaces the inherited one, so point at the shared card explicitly.
  openGraph: {
    title: "SunVo Terms of Service · WakeMates",
    description: DESCRIPTION,
    url: "/terms",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
};

/* ---------- Terms text (v1, placeholders filled; see the decisions log) ---------- */

type Item = string | { lead: string; text: string };
type Block =
  | { type: "h2"; text: string }
  | { type: "p"; lead?: string; text?: string; link?: { label: string; href: string }; after?: string }
  | { type: "ul" | "ol"; items: Item[] }
  | { type: "lines"; lines: string[] };

const CONTENT: Block[] = [
  { type: "h2", text: "1. Welcome" },
  { type: "p", lead: "Effective date: January 8, 2027" },
  {
    type: "p",
    text: "These Terms of Service (\"Terms\") are a binding agreement between you and WakeMates, Inc., a Delaware corporation (\"WakeMates,\" \"we,\" \"us\"). They govern your use of the SunVo mobile app, website and related services (the \"Services\"). Our",
    link: { label: "Privacy Policy", href: "/privacy" },
    after: " explains how we handle your information and is part of these Terms.",
  },
  {
    type: "p",
    text: "By creating an account or using the Services, you agree to these Terms. If you do not agree, do not use the Services.",
  },
  {
    type: "p",
    lead: "Please read Section 13 carefully.",
    text: " It requires most disputes to be resolved by individual binding arbitration, waives your right to a jury trial and to bring class actions, and explains how to opt out within 30 days.",
  },

  { type: "h2", text: "2. Who can use SunVo" },
  { type: "p", text: "You may use the Services only if:" },
  {
    type: "ul",
    items: [
      "You are at least 13 years old. The Services are not for children under 13, and we block sign-up for anyone who tells us they are under 13.",
      "If you are 13 to 17 (or under the age of majority where you live), a parent or legal guardian has reviewed and agreed to these Terms on your behalf.",
      "You are a real person creating your own account. No bots, no accounts for someone else, and no more than one personal account.",
      "You are not barred from using the Services under US law, and we have not previously banned you.",
      "The Services are currently offered only in the United States.",
    ],
  },
  {
    type: "p",
    lead: "Parents and guardians:",
    text: " if you allow a teen to use SunVo, you are responsible for their use and agree to these Terms for them. If you believe a child under 13 has created an account, contact us at support@wakematesapp.com and we will delete it.",
  },

  { type: "h2", text: "3. Your account" },
  {
    type: "p",
    lead: "Account security.",
    text: " You are responsible for activity on your account and for keeping your device and login secure. Tell us right away at support@wakematesapp.com if you think someone has accessed your account without permission.",
  },
  {
    type: "p",
    lead: "Accurate information.",
    text: " Give us accurate information and keep it current, including your email address, which we use to sign you in and to contact you about your account. If you lose access to that email address, you may lose access to your account.",
  },
  {
    type: "p",
    lead: "Usernames.",
    text: " We may reclaim or change a username that impersonates someone, infringes rights, or has been inactive for a long period.",
  },

  { type: "h2", text: "4. How SunVo works, and alarm reliability" },
  {
    type: "p",
    text: "SunVo lets you connect with friends, record short voice messages for each other, and set alarms that play a friend's message when you wake up. Only people you accept as friends can send you wake-up messages, and you choose which messages play. Your friends can see your alarm times and labels so they can send you messages.",
  },
  {
    type: "p",
    lead: "Do not rely on SunVo as your only alarm.",
    text: " Alarms depend on your phone, its settings and its software, all outside our control. An alarm or message may not play, or may play late or without sound, because of things like Silent or Focus modes, low battery, notification settings, iOS updates, a lack of connectivity, or a message that failed to upload. For anything important (work, school, travel, medication, appointments), set a backup alarm. To the fullest extent the law allows, we are not responsible for any loss caused by an alarm or message that did not go off as expected.",
  },
  {
    type: "p",
    lead: "Not an emergency or health service.",
    text: " SunVo is a social app. It is not designed to monitor anyone's health or safety and must not be used to contact emergency services.",
  },

  { type: "h2", text: "5. Your content" },
  {
    type: "p",
    text: "\"Your Content\" means anything you create or share through the Services, including voice messages, your name, username and text.",
  },
  { type: "p", lead: "You own Your Content.", text: " We do not claim ownership of it." },
  {
    type: "p",
    lead: "The license you give us.",
    text: " So we can run the Services, you grant WakeMates, Inc. a worldwide, non-exclusive, royalty-free, sublicensable license to host, store, copy, process, transmit, and display Your Content, solely to operate, secure, and improve the Services and to deliver Your Content to the people you choose. This license ends when Your Content is deleted from our systems, except for copies we must keep for legal reasons, copies that sit briefly in backups, and copies of reported content we keep as described in our Privacy Policy.",
  },
  {
    type: "p",
    lead: "We will not use your voice messages in ads or marketing",
    text: ", or sell them, without your separate, express permission.",
  },
  {
    type: "p",
    lead: "Your responsibility.",
    text: " You are responsible for Your Content. You promise that you have the rights needed to share it, and that it does not include anyone else's voice or likeness without their permission.",
  },
  {
    type: "p",
    lead: "Recipients.",
    text: " When you send a message, your friend can play it. We can't prevent a recipient from recording it with another device, so only send what you're comfortable sharing.",
  },
  {
    type: "p",
    lead: "Storage.",
    text: " Voice messages are deleted from our servers within 7 days after they are delivered to your friend's phone. Messages that are never delivered are deleted within 30 days after they are sent. We may keep reported messages longer, as described in our Privacy Policy. The copy on their phone stays until they delete it. We are not a backup service, so keep your own copy of anything you want to save.",
  },

  { type: "h2", text: "6. Community rules" },
  {
    type: "p",
    text: "SunVo is built to start people's days with a smile. You agree not to use the Services to:",
  },
  {
    type: "ul",
    items: [
      "Harass, bully, threaten, intimidate or demean anyone, or send messages to someone who has blocked you or asked you to stop",
      "Share hate speech, or content that attacks people based on protected characteristics",
      "Share sexual content, or any content that sexualizes minors (we report this to the National Center for Missing & Exploited Children and law enforcement)",
      "Encourage self-harm, violence, or dangerous activities",
      "Record or share someone else's voice or private conversations without their consent",
      "Impersonate any person or misrepresent who you are",
      "Share someone's private information (doxxing)",
      "Send spam, scams, chain messages or unsolicited advertising",
      "Infringe anyone's copyright, trademark, privacy or publicity rights, including copyrighted music in voice messages",
      "Break any law",
      "Reverse engineer, scrape, overload, or interfere with the Services, or access them through automated means",
      "Create accounts in bulk, sell or transfer accounts, or evade a suspension or ban",
    ],
  },

  { type: "h2", text: "7. Reporting, blocking and moderation" },
  {
    type: "p",
    lead: "Block and report.",
    text: " You can block any user and report any message or account in the app. Blocking stops that person from sending you messages or friend requests. You can also email support@wakematesapp.com.",
  },
  {
    type: "p",
    lead: "How we moderate.",
    text: " Voice messages are private between friends, and we do not routinely listen to them. We review content when it is reported, when needed to keep users safe or to comply with law, and we may use automated tools to detect spam or abuse. We aim to review reports within 24 hours.",
  },
  {
    type: "p",
    lead: "What we may do.",
    text: " If we believe content or conduct breaks these Terms or the law, we may remove content, limit features, suspend or terminate accounts, and report to law enforcement where appropriate. We are not obligated to monitor the Services, and we are not responsible for content other users send.",
  },
  {
    type: "p",
    lead: "Copyright complaints.",
    text: " If you believe content infringes your copyright, send a notice under the Digital Millennium Copyright Act to our designated agent at support@wakematesapp.com. Include the work, where the content is, your contact information, a good-faith statement, a statement under penalty of perjury that your notice is accurate and that you are authorized to act, and your signature. We terminate repeat infringers.",
  },

  { type: "h2", text: "8. Our rights, your license, and feedback" },
  {
    type: "p",
    lead: "Our property.",
    text: " The Services, including the app, software, design, sounds, logos and the SunVo and WakeMates names, belong to WakeMates, Inc. and its licensors and are protected by law. These Terms do not give you any right to use our name or branding.",
  },
  {
    type: "p",
    lead: "Your license to use the app.",
    text: " Subject to these Terms, we give you a personal, limited, non-exclusive, non-transferable, revocable license to download and use the app on Apple devices you own or control, for your personal, non-commercial use.",
  },
  {
    type: "p",
    lead: "Feedback.",
    text: " If you send us ideas or suggestions, we may use them freely without paying you or owing you anything.",
  },
  {
    type: "p",
    lead: "Changes to the Services.",
    text: " We may add, change or remove features at any time. We will try to give notice of major changes that affect you.",
  },

  { type: "h2", text: "9. Paid features" },
  { type: "p", text: "The Services are currently free. If we offer paid features or subscriptions:" },
  {
    type: "ul",
    items: [
      "Purchases are made and billed through Apple's App Store and are governed by Apple's terms. Apple, not us, handles payment and refunds.",
      "Subscriptions renew automatically until you cancel in your Apple ID settings at least 24 hours before the renewal date.",
      "We will show the price before you buy. If a subscription price changes, you will get advance notice and can cancel before it takes effect.",
      "Except where required by law or Apple's policies, purchases are non-refundable.",
    ],
  },

  { type: "h2", text: "10. Apple and third-party services" },
  {
    type: "p",
    lead: "Third-party services.",
    text: " The Services rely on providers such as Apple (iOS and the App Store) and Google Firebase (hosting, database, file storage and sign-in). Your use of their products is governed by their own terms, and we are not responsible for them.",
  },
  { type: "p", lead: "Terms required by Apple.", text: " If you downloaded the app from the App Store:" },
  {
    type: "ol",
    items: [
      "These Terms are between you and WakeMates, Inc. only, not Apple. We, not Apple, are solely responsible for the app and its content.",
      "Apple has no obligation to provide maintenance or support for the app.",
      "If the app fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any). To the maximum extent permitted by law, Apple has no other warranty obligation for the app.",
      "We, not Apple, are responsible for addressing any claims relating to the app, including product liability claims, claims that the app fails to meet legal or regulatory requirements, and consumer protection or privacy claims.",
      "We, not Apple, are responsible for investigating and resolving any claim that the app infringes a third party's intellectual property rights.",
      "You confirm you are not located in a country subject to a US government embargo and are not on any US government list of prohibited or restricted parties.",
      "Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you.",
    ],
  },
  {
    type: "p",
    text: "Your use of the app must also comply with Apple's Usage Rules in the App Store Terms of Service.",
  },

  { type: "h2", text: "11. Ending your use of SunVo" },
  {
    type: "p",
    lead: "You can leave anytime.",
    text: " Delete your account in the app under Me > Account > Delete Account. Deletion removes your profile and Your Content as described in our Privacy Policy. Messages already delivered may remain on a recipient's device until they are deleted there.",
  },
  {
    type: "p",
    lead: "We may suspend or terminate.",
    text: " We may suspend or terminate your account, or limit your access, if you break these Terms, if required by law, if your account creates risk or legal exposure for us or others, or if we stop offering the Services. For less serious issues we will usually warn you first. For serious violations, such as threats, child safety issues or illegal content, we may act immediately without notice. If you think we made a mistake, contact support@wakematesapp.com.",
  },
  {
    type: "p",
    lead: "Inactive accounts.",
    text: " We may delete accounts that have been inactive for 24 months, after giving notice where we can.",
  },
  {
    type: "p",
    lead: "What survives.",
    text: " Sections 5 (for copies we keep as described there), 8, 12, 13 and 14, and any amounts owed, survive termination.",
  },

  { type: "h2", text: "12. Disclaimers, limits on liability, and indemnity" },
  {
    type: "p",
    lead: "Disclaimers.",
    text: " THE SERVICES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE.\" TO THE FULLEST EXTENT PERMITTED BY LAW, WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT. WE DO NOT PROMISE THAT THE SERVICES WILL BE UNINTERRUPTED, ERROR-FREE OR SECURE, THAT ANY ALARM OR MESSAGE WILL PLAY ON TIME OR AT ALL, OR THAT CONTENT FROM OTHER USERS WILL BE ACCURATE OR APPROPRIATE.",
  },
  {
    type: "p",
    lead: "Limitation of liability.",
    text: " TO THE FULLEST EXTENT PERMITTED BY LAW, WakeMates, Inc. AND ITS OFFICERS, DIRECTORS, EMPLOYEES AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OPPORTUNITIES OR GOODWILL, INCLUDING FROM MISSED OR LATE ALARMS, EVEN IF WE WERE TOLD THEY WERE POSSIBLE. OUR TOTAL LIABILITY FOR ALL CLAIMS RELATING TO THE SERVICES WILL NOT EXCEED THE GREATER OF $100 OR THE AMOUNT YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM AROSE.",
  },
  {
    type: "p",
    text: "Some states do not allow certain disclaimers or limits, so some of the above may not apply to you. Nothing in these Terms limits liability that cannot be limited by law, such as for gross negligence, fraud or willful misconduct.",
  },
  {
    type: "p",
    lead: "Indemnity.",
    text: " If you are 18 or older, you agree to defend, indemnify and hold harmless WakeMates, Inc. from claims, losses and costs (including reasonable attorneys' fees) arising from Your Content, your violation of these Terms, or your violation of anyone else's rights. We will notify you of any such claim and may control its defense.",
  },

  { type: "h2", text: "13. Resolving disputes: arbitration and class action waiver" },
  {
    type: "p",
    lead: "Talk to us first.",
    text: " Before filing any claim, you agree to email support@wakematesapp.com with your name, contact information, a description of the dispute and the relief you want. We will do the same if we have a claim against you. Both sides agree to try in good faith to resolve it informally for 60 days.",
  },
  {
    type: "p",
    lead: "Binding individual arbitration.",
    text: " If we can't resolve it, you and WakeMates, Inc. agree that any dispute arising out of or relating to these Terms or the Services will be resolved by final, binding arbitration, not in court. Arbitration will be administered by the American Arbitration Association (AAA) under its Consumer Arbitration Rules, conducted by a single arbitrator, and held by video, phone, or in the county where you live. For claims of $10,000 or less, we will pay all arbitration filing and arbitrator fees, unless the arbitrator finds the claim frivolous. The Federal Arbitration Act governs this section.",
  },
  {
    type: "p",
    lead: "Exceptions.",
    text: " Either side may (a) bring an individual claim in small claims court if it qualifies, and (b) go to court to stop infringement or misuse of intellectual property. Nothing here prevents you from reporting issues to a government agency.",
  },
  {
    type: "p",
    lead: "No class actions; no jury.",
    text: " YOU AND WakeMates, Inc. EACH WAIVE THE RIGHT TO A JURY TRIAL AND TO PARTICIPATE IN A CLASS, COLLECTIVE, OR REPRESENTATIVE ACTION. Claims may be brought only on an individual basis. The arbitrator may award relief only to the individual party and only as needed for that party's claim.",
  },
  {
    type: "p",
    lead: "Mass filings.",
    text: " If 25 or more similar claims are filed by the same or coordinated counsel, they will be administered in batches of up to 25, with one arbitrator per batch, to keep costs reasonable for everyone.",
  },
  {
    type: "p",
    lead: "Public injunctive relief.",
    text: " Any request for public injunctive relief will be decided by a court after the individual arbitration ends, if the law does not allow it in arbitration.",
  },
  {
    type: "p",
    lead: "30-day opt-out.",
    text: " You may opt out of this arbitration agreement by emailing support@wakematesapp.com within 30 days after you first accept these Terms, with your name, username or email address, and a clear statement that you opt out of arbitration. Opting out does not affect any other part of these Terms.",
  },
  {
    type: "p",
    lead: "If part of this is unenforceable.",
    text: " If the class action waiver is found unenforceable for a claim, that claim (and only that claim) goes to court and this arbitration section does not apply to it. Otherwise, any unenforceable part is severed and the rest stays in effect.",
  },
  {
    type: "p",
    lead: "Future changes.",
    text: " If we change this section, you may reject the change within 30 days by emailing support@wakematesapp.com, and the prior version will continue to apply to you.",
  },

  { type: "h2", text: "14. Governing law, changes, and other terms" },
  {
    type: "p",
    lead: "Governing law.",
    text: " These Terms are governed by the laws of the State of California, without regard to conflict-of-law rules, and by the Federal Arbitration Act. Any claim not subject to arbitration will be brought only in the state or federal courts located in Orange County, California, and both sides consent to jurisdiction there.",
  },
  {
    type: "p",
    lead: "Changes to these Terms.",
    text: " We may update these Terms. If a change is material, we will notify you in the app or by email at least 14 days before it takes effect, unless it is required sooner by law or for safety. Continuing to use the Services after the effective date means you accept the update. If you don't agree, stop using the Services and delete your account.",
  },
  {
    type: "p",
    lead: "Other terms.",
    text: " These Terms and the Privacy Policy are the entire agreement between you and us about the Services. If any provision is unenforceable, the rest stays in effect. Our failure to enforce a provision is not a waiver. You may not transfer these Terms without our consent; we may transfer them in connection with a merger, acquisition, or sale of assets. Neither side is liable for delays caused by events beyond reasonable control.",
  },
  {
    type: "p",
    lead: "California users.",
    text: " Under California Civil Code Section 1789.3, you may contact the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs in writing at 1625 North Market Blvd., Suite N 112, Sacramento, CA 95834, or by phone at (800) 952-5210.",
  },

  { type: "h2", text: "15. Contact us" },
  {
    type: "lines",
    lines: [
      "WakeMates, Inc.",
      "Support and legal notices: support@wakematesapp.com",
    ],
  },
];

/* ---------- Page ---------- */

export default function TermsPage() {
  return (
    <main>
      <section
        id="top"
        className="band relative overflow-hidden bg-[linear-gradient(180deg,var(--cream)_0%,var(--tint)_100%)] pt-24 pb-16"
      >
        <Reveal className="wrap flex flex-col items-start gap-6">
          <span className="badge">
            <span className="glow-dot h-2 w-2 rounded-full bg-orange" />
            legal
          </span>
          <h1 className="display m-0 text-[clamp(40px,5.4vw,76px)] leading-[0.95]">{TITLE}</h1>
        </Reveal>
      </section>

      <section className="band bg-cream pb-32">
        <div className="wrap">
          <article className="card mx-auto max-w-[880px] p-[clamp(24px,5vw,64px)]">
            <TermsBody blocks={CONTENT} />
          </article>
        </div>
      </section>
    </main>
  );
}

function RichItem({ item }: { item: Item }) {
  if (typeof item === "string") return <>{item}</>;
  return (
    <>
      <strong className="font-semibold text-plum">{item.lead}</strong>
      {item.text}
    </>
  );
}

function TermsBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-5 text-[16px] leading-[1.7] text-plum-2">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className="feat-title mt-8 text-plum first:mt-0">
                {block.text}
              </h2>
            );
          case "p":
            return (
              <p key={i} className="m-0">
                {block.lead && <strong className="font-semibold text-plum">{block.lead}</strong>}
                {block.text}
                {block.link && (
                  <>
                    {" "}
                    <Link href={block.link.href} className="font-medium underline decoration-orange underline-offset-4">
                      {block.link.label}
                    </Link>
                  </>
                )}
                {block.after}
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="m-0 flex list-disc flex-col gap-2 pl-6 marker:text-orange">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichItem item={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="m-0 flex list-decimal flex-col gap-2 pl-6 marker:font-semibold marker:text-orange">
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichItem item={item} />
                  </li>
                ))}
              </ol>
            );
          case "lines":
            return (
              <p key={i} className="m-0 flex flex-col">
                {block.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </p>
            );
        }
      })}
    </div>
  );
}
