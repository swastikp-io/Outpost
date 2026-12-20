import type { CSSProperties } from "react";

import { DitherField, type DitherBlob } from "@/components/DitherField";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ClaudeWindow } from "@/components/mockups/ClaudeWindow";
import { DashboardWindow } from "@/components/mockups/DashboardWindow";
import { useMouseSpotlight } from "@/hooks/useMouseSpotlight";

const STAGE_BLOBS: DitherBlob[] = [
  { x: 0.5, y: 0.1, r: 0.34, strength: 0.75 },
  { x: 0.08, y: 0.75, r: 0.3, strength: 0.95 },
  { x: 0.95, y: 0.3, r: 0.28, strength: 0.9 },
  { x: 0.55, y: 0.95, r: 0.42, strength: 0.6 },
  { x: 0.2, y: 0.15, r: 0.22, strength: 0.45 },
];

const HEADLINE_LEAD = ["Your", "entire", "GTM", "function,"];
const HEADLINE_ACCENT = ["in", "one", "shared", "outpost"];

function Word({ text, index, className }: { text: string; index: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden align-top pb-[0.06em] -mb-[0.06em]">
      <span
        className={`hero-word ${className ?? ""}`}
        style={{ "--word-delay": `${index * 40}ms` } as CSSProperties}
      >
        {text}
      </span>
    </span>
  );
}

function CornerPlus({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 font-mono text-[11px] leading-none text-cream/25 select-none ${className}`}
    >
      +
    </span>
  );
}

export function Hero() {
  const spotlightRef = useMouseSpotlight<HTMLElement>();

  return (
    <section
      ref={spotlightRef}
      aria-labelledby="hero-title"
      className="spotlight-surface spotlight-dark spotlight-glow relative overflow-x-clip"
    >
      {/* Subtle technical background: faint grid, corner "+" markers, slow-drifting low-contrast glow */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 z-0" />
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0 z-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 mx-auto h-[420px] max-w-[1440px]"
      >
        <CornerPlus className="top-3 left-5 md:left-10 xl:left-[94px]" />
        <CornerPlus className="top-3 right-5 md:right-10 xl:right-[94px]" />
        <CornerPlus className="bottom-4 left-5 hidden md:left-10 lg:block xl:left-[94px]" />
        <CornerPlus className="right-5 bottom-4 hidden md:right-10 lg:block xl:right-[94px]" />
      </div>

      <div className="wrap relative z-10 pt-4 pb-16 md:pt-8 xl:pb-[88px]">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-6">
          <div className="flex flex-col">
            <h1
              id="hero-title"
              className="max-w-[820px] font-display text-h1-sm font-medium md:text-h1-md xl:text-h1-lg 2xl:text-h1"
            >
              {HEADLINE_LEAD.map((word, i) => (
                <span key={word}>
                  <Word text={word} index={i} />{" "}
                </span>
              ))}
              <span className="text-pink">
                {HEADLINE_ACCENT.map((word, i) => (
                  <span key={word}>
                    <Word text={word} index={HEADLINE_LEAD.length + i} />
                    {i < HEADLINE_ACCENT.length - 1 ? " " : ""}
                  </span>
                ))}
              </span>
            </h1>
            <div
              className="hero-rise mt-8 hidden w-fit xl:mt-auto xl:block"
              style={{ "--hero-delay": "300ms" } as CSSProperties}
            >
              <a
                href="#what"
                className="label-mono group inline-flex items-center gap-3 text-cream/75 transition-colors hover:text-cream"
              >
                Explore how it works
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
            </div>
          </div>

          <div className="max-w-[560px] xl:pt-2">
            <div className="hero-rise" style={{ "--hero-delay": "160ms" } as CSSProperties}>
              <p className="text-[18px] leading-[28px] text-cream/80">
                Outpost gives Claude the context, memory, and specialist capabilities to help your
                company understand its market, sharpen its positioning, and build repeatable
                distribution.
              </p>
            </div>
            <div className="hero-rise mt-7" style={{ "--hero-delay": "240ms" } as CSSProperties}>
              <WaitlistForm source="hero" note="No spam, unsubscribe anytime" />
            </div>
            <div className="hero-rise mt-5 xl:hidden" style={{ "--hero-delay": "300ms" } as CSSProperties}>
              <a
                href="#what"
                className="label-mono inline-flex items-center gap-3 text-cream/75 transition-colors hover:text-cream"
              >
                Explore how it works
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-rise mt-10 xl:mt-8" style={{ "--hero-delay": "340ms" } as CSSProperties}>
          <div
            role="region"
            aria-label="Product preview with fictional data: the Outpost dashboard for Lumen Labs next to a Claude Desktop conversation that calls Outpost tools and answers with the company’s own positioning."
            className="relative overflow-hidden border border-line/60 bg-ink-deep lg:aspect-video 2xl:aspect-[1240/700]"
          >
            <DitherField blobs={STAGE_BLOBS} cell={12} band={[0.12, 0.46]} edge={0.16} />
            <div className="relative flex flex-col gap-3 px-3 pt-4 pb-16 sm:px-5 lg:static lg:block lg:p-0">
              <p className="label-mono w-fit bg-ink px-3 py-1.5 text-cream lg:absolute lg:top-[2.6%] lg:left-[3.5%]">
                Outpost Dashboard
              </p>
              <DashboardWindow className="max-h-[330px] lg:absolute lg:top-[8.2%] lg:bottom-0 lg:left-[3.5%] lg:max-h-none lg:w-[58%] lg:border-b-0" />
              <p className="label-mono mt-3 w-fit bg-ink px-3 py-1.5 text-cream lg:absolute lg:top-[2.6%] lg:right-[3.4%] lg:mt-0">
                Claude Desktop
              </p>
              <ClaudeWindow className="lg:absolute lg:top-[8.2%] lg:right-[3.2%] lg:bottom-0 lg:left-[43.2%] lg:border-b-0" />
            </div>
            <p className="label-mono absolute bottom-0 left-1/2 flex w-max max-w-full -translate-x-1/2 items-center gap-2.5 bg-pink px-3 py-2 text-[10px] text-ink sm:text-[12px] lg:left-[39.6%] lg:translate-x-0">
              <span aria-hidden="true" className="size-[6px] shrink-0 bg-ink" />
              One company context · Shared over remote MCP
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
