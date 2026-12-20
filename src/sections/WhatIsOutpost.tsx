import { m } from "motion/react";
import { useState } from "react";

import { PixelButton } from "@/components/PixelButton";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useInView, useReducedMotionPref } from "@/hooks/useInView";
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
    title: "Context lives in ten tabs",
    body: "Positioning in one doc, ICP in another, the real reasoning in a Slack thread nobody can find.",
  },
  {
    title: "Every chat starts from zero",
    body: "You re-explain the company on Monday, again on Wednesday, and the answers drift.",
  },
  {
    title: "Output sounds like nobody",
    body: "Generic copy, no memory of what was approved, no link between research and posts.",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Surface({
  tag,
  title,
  line,
  rows,
  tone,
  onHoverChange,
}: {
  tag: string;
  title: string;
  line: string;
  rows: readonly (readonly [string, string])[];
  tone: "dark" | "light";
  onHoverChange?: (hovering: boolean) => void;
}) {
  const dark = tone === "dark";
  return (
    <SpotlightCard
      variant={tone}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      className={cn(
        "p-6 transition-[transform,border-color,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-1",
        dark
          ? "border border-line bg-ink-2 text-cream [@media(hover:hover)_and_(pointer:fine)]:hover:border-pink/70 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_18px_40px_-24px_rgba(255,94,169,0.45)]"
          : "border border-cream bg-cream text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:border-orange/80 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_18px_40px_-24px_rgba(255,107,44,0.45)]",
      )}
    >
      <div className="relative z-10">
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
        <p className={cn("mt-2 text-[17px] leading-[24px]", dark ? "text-cream/70" : "text-ink/75")}>
          {line}
        </p>
        <ul className="mt-6">
          {rows.map(([name, label]) => (
            <li
              key={name}
              className={cn(
                "flex items-baseline justify-between gap-4 border-t py-3 text-[17px] leading-[24px]",
                dark ? "border-line" : "border-ink/20",
              )}
            >
              <span className="min-w-0">{name}</span>
              <span
                className={cn(
                  "shrink-0 font-mono text-[12px] tracking-[0.02em]",
                  dark ? "text-cream/65" : "text-ink/70",
                )}
              >
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}

function SvgArrowLine({
  direction,
  active,
  highlighted,
  reduced,
}: {
  direction: "ltr" | "rtl";
  active: boolean;
  highlighted: boolean;
  reduced: boolean;
}) {
  const isLtr = direction === "ltr";
  return (
    <div className="relative h-3 w-full">
      <svg
        viewBox="0 0 184 12"
        className="h-3 w-full overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Dashed guide drawn via pathLength on scroll */}
        <m.path
          d={isLtr ? "M 0 6 H 178" : "M 184 6 H 6"}
          stroke={highlighted ? "var(--cream)" : "var(--pink)"}
          strokeWidth={highlighted ? 3 : 2.5}
          strokeDasharray="3 5"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={active || reduced ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: reduced ? 0 : 0.75, delay: isLtr ? 0.1 : 0.25, ease: EASE }}
          className="transition-colors duration-200"
        />
        {/* Arrowhead */}
        <m.path
          d={isLtr ? "M 173 2 L 180 6 L 173 10" : "M 11 2 L 4 6 L 11 10"}
          stroke={highlighted ? "var(--cream)" : "var(--pink)"}
          strokeWidth={2}
          strokeLinecap="square"
          initial={reduced ? { opacity: 1 } : { opacity: 0 }}
          animate={active || reduced ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.25, delay: reduced ? 0 : isLtr ? 0.72 : 0.88 }}
        />
      </svg>
      {/* Continuous traveling packet dot */}
      {!reduced && active ? (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-[2px] left-0 size-2 bg-cream",
            isLtr ? "packet-dot-ltr" : "packet-dot-rtl",
            highlighted && "scale-125 bg-peach",
          )}
        />
      ) : null}
    </div>
  );
}

function Connector({
  active,
  hoveredSurface,
  reduced,
}: {
  active: boolean;
  hoveredSurface: "none" | "a" | "b";
  reduced: boolean;
}) {
  const topHighlight = hoveredSurface === "a";
  const bottomHighlight = hoveredSurface === "b";
  const either = hoveredSurface !== "none";

  return (
    <div aria-hidden="true" className="flex flex-col items-stretch justify-center">
      {/* Desktop: animated SVG signal lines in opposite directions around the MCP block. */}
      <div className="hidden lg:block">
        <p
          className={cn(
            "mb-2.5 text-center font-mono text-[12px] tracking-[0.02em] transition-colors duration-200",
            topHighlight ? "text-cream" : "text-cream/65",
          )}
        >
          context →
        </p>
        <SvgArrowLine
          direction="ltr"
          active={active}
          highlighted={topHighlight}
          reduced={reduced}
        />
        <div
          className={cn(
            "relative mx-7 my-7 flex h-16 items-center justify-center font-mono text-[16px] tracking-[0.08em] text-ink transition-transform duration-200",
            either && "scale-[1.04]",
          )}
        >
          <span className="clip-step absolute inset-0 bg-pink" />
          <span className="relative">MCP</span>
        </div>
        <SvgArrowLine
          direction="rtl"
          active={active}
          highlighted={bottomHighlight}
          reduced={reduced}
        />
        <p
          className={cn(
            "mt-2.5 text-center font-mono text-[12px] tracking-[0.02em] transition-colors duration-200",
            bottomHighlight ? "text-cream" : "text-cream/65",
          )}
        >
          ← memory
        </p>
      </div>
      {/* Stacked: the same connection, drawn vertically. */}
      <div className="flex items-center justify-center gap-4 py-4 lg:hidden">
        <span className="font-mono text-[12px] tracking-[0.02em] text-cream/65">context ↓</span>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 8 28" className="h-7 w-2" fill="none">
            <m.path
              d="M 4 0 V 28"
              stroke="var(--pink)"
              strokeWidth="2.5"
              strokeDasharray="3 4"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active || reduced ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: reduced ? 0 : 0.5, ease: EASE }}
            />
          </svg>
          <div className="relative flex h-12 w-[110px] items-center justify-center font-mono text-[15px] tracking-[0.12em] text-ink">
            <span className="clip-step absolute inset-0 bg-pink" />
            <span className="relative">MCP</span>
          </div>
          <svg viewBox="0 0 8 28" className="h-7 w-2" fill="none">
            <m.path
              d="M 4 28 V 0"
              stroke="var(--pink)"
              strokeWidth="2.5"
              strokeDasharray="3 4"
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={active || reduced ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: reduced ? 0 : 0.5, delay: 0.15, ease: EASE }}
            />
          </svg>
        </div>
        <span className="font-mono text-[11px] tracking-[0.04em] text-cream/65">↑ memory</span>
      </div>
    </div>
  );
}

function ProblemCard({
  index,
  title,
  body,
}: {
  index: number;
  title: string;
  body: string;
}) {
  const [ref, inView] = useInView<HTMLLIElement>({ threshold: 0.25 });
  const reduced = useReducedMotionPref();

  return (
    <m.li
      ref={ref}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      transition={{ duration: reduced ? 0.25 : 0.5, delay: reduced ? 0 : index * 0.08, ease: EASE }}
      className="h-full"
    >
      <SpotlightCard
        variant="dark"
        className="h-full border-t border-cream/80 pt-6 pb-4 px-2 -mx-2 transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5"
      >
        <div className="relative z-10">
          <p className="label-mono flex items-center gap-1.5 text-orange">
            <span>The problem ·</span>
            <m.span
              className="inline-block tabular-nums"
              initial={reduced ? false : { opacity: 0, rotateX: -75 }}
              animate={inView || reduced ? { opacity: 1, rotateX: 0 } : { opacity: 0, rotateX: -75 }}
              transition={{
                duration: 0.45,
                delay: reduced ? 0 : 0.12 + index * 0.09,
                ease: EASE,
              }}
            >
              0{index + 1}
            </m.span>
          </p>
          <h3 className="mt-4 font-display text-h3 font-medium">{title}</h3>
          <p className="mt-3 text-[17px] leading-[24px] text-cream/70">{body}</p>
        </div>
      </SpotlightCard>
    </m.li>
  );
}

export function WhatIsOutpost() {
  const [connectorRef, connectorInView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const [hoveredSurface, setHoveredSurface] = useState<"none" | "a" | "b">("none");
  const reduced = useReducedMotionPref();

  return (
    <section id="what" aria-labelledby="what-title" className="bg-ink text-cream">
      <div className="wrap py-20 lg:py-28 2xl:py-section">
        <SectionHeader
          title={
            <span id="what-title">
              Two surfaces, <span className="text-pink">one company context</span>
            </span>
          }
          body="A dashboard where your company knowledge lives, and Claude Desktop where the work happens, connected over remote MCP."
        />

        <Reveal className="mt-10 lg:mt-12">
          <div
            ref={connectorRef}
            className="grid lg:grid-cols-[minmax(0,1fr)_184px_minmax(0,1fr)]"
          >
            <Surface
              tag="Surface A"
              title="Outpost Dashboard"
              line="Where your company is written down once"
              rows={DASHBOARD_ROWS}
              tone="dark"
              onHoverChange={(h) => setHoveredSurface(h ? "a" : "none")}
            />
            <Connector
              active={connectorInView}
              hoveredSurface={hoveredSurface}
              reduced={reduced}
            />
            <Surface
              tag="Surface B"
              title="Claude Desktop"
              line="Where the marketing work gets done"
              rows={CLAUDE_ROWS}
              tone="light"
              onHoverChange={(h) => setHoveredSurface(h ? "b" : "none")}
            />
          </div>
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
            <ProblemCard key={problem.title} index={i} title={problem.title} body={problem.body} />
          ))}
        </ul>

        <Reveal className="mt-12">
          <PixelButton href="#waitlist">Join the waitlist</PixelButton>
        </Reveal>
      </div>
    </section>
  );
}
