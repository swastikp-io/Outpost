import { DitherField, type DitherBlob } from "@/components/DitherField";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";

const DATA_PRIVACY_NOTE = {
  heading: "What Outpost stores and who sees it",
  lines: [
    "Outpost connects to Claude Desktop through a remote connector that you authorize",
    "Your company context and memory live in your own Outpost workspace",
    "Nothing is published to LinkedIn or X without your approval",
  ],
} as const;

// Warm blobs in the corners; the middle stays ink behind the copy.
const BAND_BLOBS: DitherBlob[] = [
  { x: -0.02, y: 0.5, r: 0.2, strength: 1.05 },
  { x: 1.02, y: 0.5, r: 0.2, strength: 1.05 },
  { x: 0.04, y: 0.02, r: 0.2, strength: 0.85 },
  { x: 0.96, y: 0.02, r: 0.2, strength: 0.85 },
  { x: 0.04, y: 0.98, r: 0.2, strength: 0.85 },
  { x: 0.96, y: 0.98, r: 0.2, strength: 0.85 },
];

export function JoinWaitlist() {
  return (
    <section
      id="waitlist"
      aria-labelledby="waitlist-title"
      className="relative flex min-h-[720px] items-center overflow-hidden bg-ink text-cream"
    >
      <DitherField blobs={BAND_BLOBS} cell={14} band={[0.05, 0.5]} />
      {/* Radial ink scrim keeps the copy above 4.5:1 over the field. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_62%_70%_at_center,var(--ink)_0%,var(--ink)_62%,transparent_100%)] max-md:bg-[radial-gradient(ellipse_120%_62%_at_center,var(--ink)_0%,var(--ink)_70%,transparent_100%)]"
      />
      <div className="wrap relative py-24 text-center">
        <Reveal>
          <h2
            id="waitlist-title"
            className="mx-auto max-w-[900px] font-display text-[42px] leading-[1] font-medium tracking-[-0.035em] md:text-[62px] 2xl:text-[76px]"
          >
            Get your <span className="text-pink">outpost</span> before everyone else
          </h2>
        </Reveal>
        <Reveal delay={60}>
          <p className="mx-auto mt-7 max-w-[620px] text-[18px] leading-[28px] text-cream/85 md:text-[20px] md:leading-[32px]">
            Join the waitlist for early access to Outpost — one email when your invite is ready
          </p>
        </Reveal>
        <Reveal delay={120} className="mx-auto mt-10 max-w-[720px]">
          <WaitlistForm
            source="footer"
            cta="Get early access"
            note="No spam, unsubscribe anytime — we’ll only email about Outpost access"
          />
        </Reveal>
        <Reveal delay={180} className="mx-auto mt-10 max-w-[620px]">
          <p className="label-mono text-cream/70">{DATA_PRIVACY_NOTE.heading}</p>
          <div className="mt-3 space-y-1 text-[16px] leading-[24px] text-cream/80 md:text-[17px] md:leading-[28px]">
            {DATA_PRIVACY_NOTE.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
