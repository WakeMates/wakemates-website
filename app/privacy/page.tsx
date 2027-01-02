import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

const TITLE = "SunVo Privacy Policy";
const DESCRIPTION = "How WakeMates collects, uses and shares information in the SunVo app.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  // Setting openGraph here replaces the inherited one, so point at the shared card explicitly.
  openGraph: {
    title: "SunVo Privacy Policy · WakeMates",
    description: DESCRIPTION,
    url: "/privacy",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.title }],
  },
};

/* ---------- Policy text (v1, placeholders filled; see the decisions log) ---------- */

type Item = string | { lead: string; text: string };
type Block =
  | { type: "h2"; text: string }
  | { type: "p"; lead?: string; text?: string; link?: { label: string; href: string }; after?: string }
  | { type: "ul"; items: Item[] }
  | { type: "table"; head: string[]; rows: string[][] };

const CONTENT: Block[] = [
  { type: "h2", text: "1. Introduction" },
  { type: "p", lead: "Effective date: January 8, 2027" },
  {
    type: "p",
    text: "This Privacy Policy explains how WakeMates, Inc. (\"WakeMates,\" \"we,\" \"us\") collects, uses and shares information when you use the SunVo app, website and related services (the \"Services\"). It is part of our",
    link: { label: "Terms of Service", href: "/terms" },
    after: ".",
  },
  { type: "p", lead: "The short version:" },
  {
    type: "ul",
    items: [
      "Your voice messages go only to the friends you send them to.",
      "We do not sell your personal information or share it for targeted advertising.",
      "We use your information to run the app, keep it safe, and make it better.",
      "You can delete your account and data in the app at any time.",
    ],
  },

  { type: "h2", text: "2. Information we collect" },
  {
    type: "table",
    head: ["Category", "What it includes", "Where it comes from"],
    rows: [
      [
        "Account information",
        "Name, username and email address. Your password is stored in encrypted form by our sign-in provider.",
        "You",
      ],
      [
        "Age confirmation",
        "Whether you are 13 to 17 or 18 and older, and when you agreed to our Terms. We do not keep your birth date.",
        "You, stored on your device",
      ],
      [
        "Voice messages",
        "Audio recordings you create and send, plus who sent them, who received them, and when",
        "You",
      ],
      [
        "Friends and social activity",
        "Friend requests, friend list, blocks, reports, and alarms you set or receive",
        "You and other users",
      ],
      [
        "Alarm settings",
        "Alarm times, labels, repeat schedules, time zone, and which messages are assigned to which alarm. Your alarm times and labels are shared with your friends so they can send you wake-up messages.",
        "You and your device",
      ],
      [
        "Device and technical data",
        "Device model, iOS version, app version, language and IP address",
        "Your device, automatically",
      ],
      [
        "Purchase information (only if you buy something)",
        "Subscription status and transaction records. Apple handles payment details; we never see your card number.",
        "Apple",
      ],
      ["Communications with us", "Messages you send to support, survey answers and feedback", "You"],
    ],
  },
  {
    type: "p",
    lead: "Device permissions.",
    text: " The app asks for microphone access to record messages, notification access to deliver alarms, and photo library access only so you can choose a profile picture. You can turn these off in iOS Settings at any time, though some features will stop working.",
  },
  {
    type: "p",
    lead: "What we don't collect.",
    text: " We do not collect precise location, and we do not use your voice to identify you biometrically.",
  },

  { type: "h2", text: "3. How we use information" },
  {
    type: "ul",
    items: [
      {
        lead: "To provide the Services:",
        text: " create your account, connect you with friends, deliver voice messages, and play them at your alarm times",
      },
      {
        lead: "To keep people safe:",
        text: " verify accounts, prevent spam and fraud, enforce our Terms, review reports, and block under-13 sign-ups",
      },
      { lead: "To improve the app:", text: " fix bugs and develop new features" },
      {
        lead: "To communicate with you:",
        text: " send account and security emails, service updates and support replies, and, if you opt in, product news",
      },
      {
        lead: "For legal reasons:",
        text: " comply with law, respond to lawful requests, and protect our rights and the rights of others",
      },
    ],
  },
  {
    type: "p",
    text: "We do not use the contents of your voice messages for advertising, and we do not use them to train AI models.",
  },

  { type: "h2", text: "4. How we share information" },
  {
    type: "p",
    lead: "We do not sell your personal information, and we do not share it for cross-context behavioral (targeted) advertising.",
    text: " We share information only as follows:",
  },
  {
    type: "ul",
    items: [
      {
        lead: "With your friends:",
        text: " your name, username, initials, alarm times and labels, and the voice messages you send them. People who aren't your friends can find you by your name or username and see only your name, username and initials.",
      },
      {
        lead: "With service providers:",
        text: " companies that help us run the Services under contracts limiting their use of your data to work for us. These include Google Firebase (cloud hosting, database, file storage and sign-in) and Apple (notifications and purchases).",
      },
      {
        lead: "For legal and safety reasons:",
        text: " to comply with law or valid legal process, to protect someone from serious harm, to investigate fraud or abuse, and to report child sexual exploitation to the National Center for Missing & Exploited Children.",
      },
      {
        lead: "In a business transfer:",
        text: " if we are involved in a merger, acquisition, financing or sale of assets, your information may transfer as part of that deal, subject to this Policy.",
      },
      { lead: "With your consent:", text: " for any other purpose you agree to." },
    ],
  },
  { type: "p", text: "We may share aggregated or de-identified information that cannot reasonably identify you." },

  { type: "h2", text: "5. How long we keep information" },
  {
    type: "table",
    head: ["Information", "How long we keep it"],
    rows: [
      [
        "Voice messages",
        "Deleted from our servers within 7 days after delivery to your friend's phone. Messages that are never delivered are deleted within 30 days after they are sent. Reported messages may be kept longer, as described below. The copy on their phone stays until they delete it.",
      ],
      [
        "Account and profile",
        "While your account is active; deleted within 30 days after you delete your account. When you delete your account, we also delete your voice messages still on our servers within the same 30 days, except reported messages. Copies already on a friend's phone are not affected.",
      ],
      ["Device and technical data", "Up to 24 months"],
      ["Reports and safety records", "As long as needed to keep the Services safe and meet legal obligations, even if an account is deleted. When you report a message, we keep a copy of it, including the audio. When you report a person, we keep copies of up to five of the most recent messages they sent you that are still on our servers. While a report is open, we may also keep other messages that person sent you."],
    ],
  },
  {
    type: "p",
    text: "Deleted data may remain in encrypted backups for up to 90 days before it is overwritten. We may keep information longer when the law requires it or to resolve disputes.",
  },

  { type: "h2", text: "6. Your choices and rights" },
  {
    type: "p",
    lead: "In the app:",
    text: " you can edit your profile, delete messages, remove or block friends, turn off permissions in iOS Settings, and delete your account under Me > Account > Delete Account. Deleting a message you sent removes it from your own list. The copy on our servers is deleted on the schedule in Section 5.",
  },
  {
    type: "p",
    lead: "Marketing:",
    text: " opt out of promotional emails with the unsubscribe link. We will still send account and security messages.",
  },
  {
    type: "p",
    lead: "Privacy rights for all US users.",
    text: " Wherever you live in the US, you can ask us to:",
  },
  {
    type: "ul",
    items: [
      "Tell you what personal information we have about you and give you a copy",
      "Correct inaccurate information",
      "Delete your information",
    ],
  },
  {
    type: "p",
    text: "Some states, including California, Colorado, Connecticut, Virginia, Texas and Oregon, give residents these rights by law, along with the right to opt out of the sale of personal information, targeted advertising, and certain profiling. We don't do any of those things.",
  },
  {
    type: "p",
    lead: "How to make a request:",
    text: " email support@wakematesapp.com. We will verify your identity, usually by confirming control of your account or email address, and respond within 45 days. You may use an authorized agent, and we may ask for proof of their authority. If we deny your request, you may appeal by replying to our decision, and if your appeal is denied you may contact your state attorney general. We will not discriminate against you for using these rights.",
  },
  {
    type: "p",
    lead: "California notice.",
    text: " In the past 12 months we collected the categories of personal information listed in Section 2 (identifiers, audio information, internet or device activity, and commercial information if you made a purchase), for the purposes in Section 3, and disclosed them to the recipients in Section 4. We do not sell or share personal information as California law defines those terms, and we do not use sensitive personal information to infer characteristics about you.",
  },

  { type: "h2", text: "7. Teens and children" },
  {
    type: "p",
    lead: "Under 13.",
    text: " SunVo is not for children under 13. We ask for age at sign-up and block anyone who says they are under 13. We do not knowingly collect personal information from children under 13. If we learn we have, we will delete it promptly. Parents who believe their child has an account can contact support@wakematesapp.com.",
  },
  {
    type: "p",
    lead: "Teens 13 to 17.",
    text: " Teens may use SunVo with a parent's or guardian's agreement to our Terms. For teen accounts, only accepted friends can send them messages, and we never send teens promotional messages. We never sell teens' personal information or use it for targeted advertising. Parents can request access to or deletion of their teen's information by emailing support@wakematesapp.com.",
  },

  { type: "h2", text: "8. Security, changes, and contact" },
  {
    type: "p",
    lead: "Security.",
    text: " We use reasonable safeguards to protect your information, including encryption in transit and at rest, access controls, and limiting employee access to what's needed. No system is perfectly secure, so we can't guarantee security. If a breach affects you, we will notify you as the law requires.",
  },
  {
    type: "p",
    lead: "Where data is stored.",
    text: " We store and process information in the United States.",
  },
  {
    type: "p",
    lead: "Do Not Track.",
    text: " Our app doesn't respond to browser Do Not Track signals, but we do not track you across other companies' apps or websites.",
  },
  {
    type: "p",
    lead: "Changes.",
    text: " We may update this Policy. If a change is material, we will notify you in the app or by email before it takes effect, and we will update the effective date above.",
  },
  {
    type: "p",
    lead: "Contact us.",
    text: " WakeMates, Inc. Privacy questions and requests: support@wakematesapp.com.",
  },
];

/* ---------- Page ---------- */

export default function PrivacyPage() {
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
            <PolicyBody blocks={CONTENT} />
          </article>
        </div>
      </section>
    </main>
  );
}

function PolicyBody({ blocks }: { blocks: Block[] }) {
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
                    {typeof item === "string" ? (
                      item
                    ) : (
                      <>
                        <strong className="font-semibold text-plum">{item.lead}</strong>
                        {item.text}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="overflow-x-auto rounded-[20px] border border-line">
                <table className="w-full border-collapse text-left text-[15px] leading-[1.55]">
                  <thead className="bg-tint text-plum">
                    <tr>
                      {block.head.map((h) => (
                        <th key={h} scope="col" className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-line align-top">
                        {row.map((cell, c) => (
                          <td key={c} className={c === 0 ? "px-4 py-3 font-medium text-plum" : "px-4 py-3"}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
