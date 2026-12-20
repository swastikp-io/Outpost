import { AnimatePresence, m } from "motion/react";
import { useState, type KeyboardEvent } from "react";

import { MockLabel } from "./parts";
import { PixelMark } from "@/components/PixelMark";
import { useCountUp } from "@/hooks/useCountUp";
import { useInView, useReducedMotionPref } from "@/hooks/useInView";
import { useMouseSpotlight } from "@/hooks/useMouseSpotlight";
import { cn } from "@/lib/utils";

type TabId = "overview" | "positioning" | "competitors" | "icp" | "voice" | "decisions";

const TABS: { id: TabId; label: string }[] = [
  { id: "overview", label: "Intelligence" },
  { id: "positioning", label: "Positioning" },
  { id: "competitors", label: "Competitors" },
  { id: "icp", label: "ICP" },
  { id: "voice", label: "Brand voice" },
  { id: "decisions", label: "Recent decisions" },
];

const CARDS = [
  {
    id: "positioning" as const,
    label: "Positioning · Approved",
    body: "Evaluation infrastructure for AI teams who ship weekly.",
  },
  {
    id: "competitors" as const,
    label: "Competitors",
    body: "Gaugeline · Evalbase · Tracewell",
    accent: true,
  },
  {
    id: "icp" as const,
    label: "ICP",
    body: "Heads of ML at Series A–C AI companies, 20–200 engineers.",
  },
  {
    id: "voice" as const,
    label: "Brand voice",
    body: "Direct · Technical · Dry",
  },
];

const DECISIONS = [
  { date: "Dec 9", text: "Lead with regression safety" },
  { date: "Dec 2", text: "LinkedIn series approved for CTOs" },
  { date: "Nov 21", text: "Drop the “observability” framing" },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Surface A: the Outpost dashboard, with fictional Lumen Labs data.
// Interactive sidebar tabs cross-fade panels using only existing mock data;
// subtle 6deg cursor parallax tilt and shadow shift run purely via CSS variables.
export function DashboardWindow({ className }: { className?: string }) {
  const [active, setActive] = useState<TabId>("overview");
  const [inViewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const tiltRef = useMouseSpotlight<HTMLDivElement>({ enableTilt: true });
  const reduced = useReducedMotionPref();

  const competitorCount = useCountUp(3, inView, 520);
  const decisionCount = useCountUp(DECISIONS.length, inView, 620);

  function setRefs(node: HTMLDivElement | null) {
    (inViewRef as { current: HTMLDivElement | null }).current = node;
    (tiltRef as { current: HTMLDivElement | null }).current = node;
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % TABS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + TABS.length) % TABS.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = TABS.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    const target = TABS[next];
    if (target) {
      setActive(target.id);
      document.getElementById(`dash-tab-${target.id}`)?.focus();
    }
  }

  return (
    <div
      ref={setRefs}
      style={
        reduced
          ? undefined
          : ({
              transform:
                "perspective(1100px) rotateX(calc(var(--ny, 0) * -4.5deg)) rotateY(calc(var(--nx, 0) * 5.5deg))",
              boxShadow:
                "calc(var(--nx, 0) * -14px) calc(12px + var(--ny, 0) * -10px) 34px -18px rgba(0, 0, 0, 0.75)",
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease",
              willChange: "transform",
            } as React.CSSProperties)
      }
      className={cn(
        "flex flex-col overflow-hidden border border-line bg-ink-deep text-cream",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-[12px] leading-[16px] text-cream/70">
        <span>app.outpost — Lumen Labs</span>
        <span className="hidden gap-3 text-[10px] text-cream/60 tabular-nums sm:flex">
          <span>{competitorCount} rivals</span>
          <span>{decisionCount} decisions</span>
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[124px_minmax(0,1fr)] sm:grid-cols-[164px_minmax(0,1fr)]">
        <div className="border-r border-line p-3 sm:p-4">
          <div className="flex items-center gap-2 px-1 py-2 text-[16px] sm:gap-2.5 sm:text-[17px]">
            <PixelMark size={18} />
            Outpost
          </div>
          <div
            role="tablist"
            aria-label="Dashboard sections"
            aria-orientation="vertical"
            className="mt-2 space-y-0.5 text-[13px] leading-[19px] sm:text-[14px] sm:leading-[20px]"
          >
            {TABS.map((tab, i) => {
              const selected = active === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`dash-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`dash-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(tab.id)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={cn(
                    "block w-full cursor-pointer px-2 py-1 text-left transition-colors duration-150",
                    selected ? "bg-line text-cream" : "text-cream/70 hover:bg-ink-2 hover:text-cream",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-w-0 overflow-hidden p-4">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={active}
              id={`dash-panel-${active}`}
              role="tabpanel"
              aria-labelledby={`dash-tab-${active}`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0.15 : 0.22, ease: EASE }}
            >
              <MockLabel>
                {active === "overview"
                  ? "Company intelligence"
                  : TABS.find((t) => t.id === active)?.label}
              </MockLabel>
              <p className="mt-1 text-[20px] leading-[28px]">Lumen Labs</p>

              {active === "overview" ? (
                <>
                  <div className="mt-3 grid gap-2.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                    {CARDS.map((card, i) => (
                      <m.button
                        key={card.label}
                        type="button"
                        onClick={() => setActive(card.id)}
                        initial={reduced ? false : { opacity: 0, y: 8 }}
                        animate={inView ? { opacity: 1, y: 0 } : reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                        transition={{ duration: 0.36, delay: reduced ? 0 : i * 0.055, ease: EASE }}
                        className="cursor-pointer border border-line p-3 text-left transition-colors duration-150 hover:border-cream/40 hover:bg-ink-2"
                      >
                        <MockLabel className={card.accent ? "text-orange" : ""}>
                          {card.label}
                        </MockLabel>
                        <p className="mt-2 text-[14px] leading-[20px]">{card.body}</p>
                      </m.button>
                    ))}
                  </div>
                  <MockLabel className="mt-5">Recent decisions</MockLabel>
                  <ul className="mt-2 text-[14px] leading-[20px]">
                    {DECISIONS.map((d, i) => (
                      <m.li
                        key={d.date}
                        initial={reduced ? false : { opacity: 0, x: -6 }}
                        animate={inView ? { opacity: 1, x: 0 } : reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
                        transition={{
                          duration: 0.32,
                          delay: reduced ? 0 : 0.18 + i * 0.06,
                          ease: EASE,
                        }}
                        className="flex gap-3 border-t border-line py-2"
                      >
                        <span className="w-12 shrink-0 font-mono text-[11px] text-cream/65">
                          {d.date}
                        </span>
                        <span className="min-w-0">{d.text}</span>
                      </m.li>
                    ))}
                  </ul>
                </>
              ) : null}

              {active === "positioning" ? (
                <div className="mt-3 space-y-3">
                  <div className="border border-pink/60 bg-ink-2 p-4">
                    <MockLabel className="text-pink">Positioning · Approved</MockLabel>
                    <p className="mt-2 text-[16px] leading-[24px] text-cream">
                      Evaluation infrastructure for AI teams who ship weekly.
                    </p>
                  </div>
                  <div className="border border-line p-3">
                    <MockLabel>Related decision</MockLabel>
                    <p className="mt-1.5 text-[14px] leading-[20px] text-cream/85">
                      Dec 9 — Lead with regression safety
                    </p>
                  </div>
                </div>
              ) : null}

              {active === "competitors" ? (
                <div className="mt-3 space-y-2.5">
                  <p className="font-mono text-[12px] text-orange tabular-nums">
                    {competitorCount} tracked competitors
                  </p>
                  <ul className="space-y-2">
                    {["Gaugeline", "Evalbase", "Tracewell"].map((name, i) => (
                      <m.li
                        key={name}
                        initial={reduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.05, ease: EASE }}
                        className="flex items-center justify-between border border-line bg-ink-2 px-3 py-2.5 text-[14px]"
                      >
                        <span>{name}</span>
                        <span className="font-mono text-[11px] text-orange">0{i + 1}</span>
                      </m.li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {active === "icp" ? (
                <div className="mt-3 border border-line bg-ink-2 p-4">
                  <MockLabel>Target buyer</MockLabel>
                  <p className="mt-2 text-[16px] leading-[24px] text-cream">
                    Heads of ML at Series A–C AI companies, 20–200 engineers.
                  </p>
                </div>
              ) : null}

              {active === "voice" ? (
                <div className="mt-3 space-y-3">
                  <MockLabel>Approved tone</MockLabel>
                  <div className="flex flex-wrap gap-2">
                    {["Direct", "Technical", "Dry"].map((trait) => (
                      <span
                        key={trait}
                        className="inline-flex items-center gap-2 bg-line px-3 py-2 font-mono text-[12px] text-cream"
                      >
                        <span aria-hidden="true" className="size-[5px] bg-orange" />
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              {active === "decisions" ? (
                <ul className="mt-3 text-[14px] leading-[22px]">
                  {DECISIONS.map((d, i) => (
                    <m.li
                      key={d.date}
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.06, ease: EASE }}
                      className="flex gap-3 border-t border-line py-3"
                    >
                      <span className="w-12 shrink-0 font-mono text-[11px] text-pink">
                        {d.date}
                      </span>
                      <span className="min-w-0">{d.text}</span>
                    </m.li>
                  ))}
                </ul>
              ) : null}
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
