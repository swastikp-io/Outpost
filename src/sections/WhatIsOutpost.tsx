import { PixelButton } from "@/components/PixelButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { cn } from "@/lib/utils";

const DASHBOARD_ROWS = [
  ["Company context", "ICP · voice"],
  ["Marketing memory", "decisions"],
  ["LinkedIn library", "approved"],
  ["X library", "approved"],
  ["Workflows", "tasks"],
] as const;

const CLAUDE_ROWS = [
  ["Ask in plain language", "chat"],
  ["Calls Outpost tools", "mcp"],
  ["Reads your context", "read"],
  ["Writes back decisions", "write"],
  ["Drafts in your voice", "content"],
] as const;

const PROBLEMS = [
  {
    title: "Context lives in ten tabs.",
    body: "Positioning in one doc, ICP in another, the real reasoning in a Slack thread nobody can find.",
  },
  {
    title: "Every chat starts from zero.",
    body: "You re-explain the company on Monday, again on Wednesday, and the answers drift.",
  },
  {
    title: "Output sounds like nobody.",
    body: "Generic copy, no memory of what was approved, no link between research and posts.",
  },
];

function Surface({
  tag,
  title,
  line,
  rows,
  tone,
}: {
  tag: string;
  title: string;
  line: string;
  rows: readonly (readonly [string, string])[];
  tone: "dark" | "light";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "p-6 sm:p-8",
        dark ? "border border-line bg-ink-2 text-cream" : "border border-cream bg-cream text-ink",
      )}
    >
      <p
        className={cn(
          "label-mono inline-block px-3 py-2",
          dark ? "bg-pink text-ink" : "bg-ink text-cream",
        )}
      >
        {tag}
      </p>
      <h3 className="mt-6 font-display text-[28px] leading-[32px] font-medium tracking-[-0.02em] sm:text-[32px] sm:leading-[36px]">
        {title}
      </h3>
      <p className={cn("mt-2 text-[17px] leading-[26px]", dark ? "text-cream/70" : "text-ink/75")}>
        {line}
      </p>
      <ul className="mt-6">
        {rows.map(([name, label]) => (
          <li
            key={name}
            className={cn(
              "flex items-baseline justify-between gap-4 border-t py-3 text-[17px] leading-[22px]",
              dark ? "border-line" : "border-ink/20",
            )}
          >
            <span className="min-w-0">{name}</span>
            <span
              className={cn(
                "shrink-0 font-mono text-[12px] tracking-[0.04em]",
                dark ? "text-cream/65" : "text-ink/70",
              )}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function PacketLine({ direction }: { direction: "ltr" | "rtl" }) {
  return (
    <div className="relative h-0 border-t-[3px] border-dotted border-pink">
      <span
        className={cn(
          "absolute -top-[5.5px] -ml-1 size-2 bg-cream",
          direction === "ltr" ? "packet-ltr" : "packet-rtl",
        )}
      />
    </div>
  );
}

function Connector() {
  return (
    <div aria-hidden="true" className="flex flex-col items-stretch justify-center">
      {/* Desktop: two dotted packet lines in opposite directions around the MCP block. */}
      <div className="hidden lg:block">
        <p className="mb-3 text-center font-mono text-[11px] tracking-[0.04em] text-cream/65">
          context →
        </p>
        <PacketLine direction="ltr" />
        <div className="relative mx-7 my-8 flex h-[62px] items-center justify-center font-mono text-[16px] tracking-[0.12em] text-ink">
          <span className="clip-step absolute inset-0 bg-pink" />
          <span className="relative">MCP</span>
        </div>
        <PacketLine direction="rtl" />
        <p className="mt-3 text-center font-mono text-[11px] tracking-[0.04em] text-cream/65">
          ← memory
        </p>
      </div>
      {/* Stacked: the same connection, drawn vertically. */}
      <div className="flex items-center justify-center gap-4 lg:hidden">
        <span className="font-mono text-[11px] tracking-[0.04em] text-cream/65">context ↓</span>
        <div className="flex flex-col items-center">
          <span className="h-6 border-l-[3px] border-dotted border-pink" />
          <div className="relative flex h-12 w-[110px] items-center justify-center font-mono text-[15px] tracking-[0.12em] text-ink">
            <span className="clip-step absolute inset-0 bg-pink" />
            <span className="relative">MCP</span>
          </div>
          <span className="h-6 border-l-[3px] border-dotted border-pink" />
        </div>
        <span className="font-mono text-[11px] tracking-[0.04em] text-cream/65">↑ memory</span>
      </div>
    </div>
  );
}

export function WhatIsOutpost() {
  return (
    <section id="what" aria-labelledby="what-title" className="bg-ink text-cream">
      <div className="wrap py-20 lg:py-28 2xl:py-section">
        <SectionHeader
          title={
            <span id="what-title">
              Two surfaces. <span className="text-pink">One company context.</span>
            </span>
          }
          body="A dashboard where your company knowledge lives, and Claude Desktop where the work happens, connected over remote MCP."
        />

        <Reveal className="mt-10 grid lg:mt-12 lg:grid-cols-[minmax(0,1fr)_184px_minmax(0,1fr)]">
          <Surface
            tag="Surface A"
            title="Outpost Dashboard"
            line="Where your company is written down once."
            rows={DASHBOARD_ROWS}
            tone="dark"
          />
          <Connector />
          <Surface
            tag="Surface B"
            title="Claude Desktop"
            line="Where the marketing work gets done."
            rows={CLAUDE_ROWS}
            tone="light"
          />
        </Reveal>

        <Reveal className="mt-10">
          <p className="max-w-[1080px] font-display text-[26px] leading-[32px] font-medium tracking-[-0.025em] md:text-[34px] md:leading-[42px]">
            Claude stops starting from zero. It{" "}
            <span className="text-peach">already knows your company</span>, and{" "}
            <span className="text-peach">remembers what you decided</span>.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-10 md:grid-cols-3 md:gap-10">
          {PROBLEMS.map((problem, i) => (
            <Reveal as="li" key={problem.title} delay={i * 60} className="border-t border-cream/80 pt-6">
              <p className="label-mono text-orange">The problem · 0{i + 1}</p>
              <h3 className="mt-4 font-display text-h3 font-medium">{problem.title}</h3>
              <p className="mt-3 text-[17px] leading-[26px] text-cream/70">{problem.body}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-12">
          <PixelButton href="#waitlist">Join the waitlist</PixelButton>
        </Reveal>
      </div>
    </section>
  );
}
