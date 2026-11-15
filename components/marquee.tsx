import { Avatar } from "@/components/ui/avatar";

const NOTES = [
  { initials: "JL", name: "Jordan", color: "var(--orange)", text: "Come on, get up! Leg day waits for no one. Let's go!" },
  { initials: "SR", name: "Sam", color: "var(--lavender)", text: "Good morning sunshine! Brunch in an hour, don't you dare be late!" },
  { initials: "JL", name: "Jordan", color: "var(--peach)", text: "Rise and grind! I'm already at the gym. Don't be late!" },
];

/** Repeat the notes so the -50% translate loops seamlessly. */
const LOOP = Array.from({ length: 4 }, () => NOTES).flat();

export function Marquee() {
  return (
    <section
      aria-label="Example wake-up messages"
      className="marquee-wrap overflow-hidden border-b border-line bg-cream py-7"
    >
      <div className="marquee">
        {LOOP.map((note, i) => (
          <div
            key={i}
            aria-hidden={i >= NOTES.length || undefined}
            className="flex h-[60px] items-center gap-3 rounded-full border border-line bg-white pr-5 pl-2.5 whitespace-nowrap"
          >
            <Avatar initials={note.initials} size={40} color={note.color} />
            <span className="text-[15px] font-semibold">{note.name}</span>
            <span className="text-[15px] text-mauve">“{note.text}”</span>
          </div>
        ))}
      </div>
    </section>
  );
}
