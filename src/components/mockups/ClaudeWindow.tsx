import { useEffect, useState } from "react";

import { ToolRow, UserBubble } from "./parts";
import { prefersReducedMotion, useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const TOOLS = [
  "outpost.get_company_context",
  "outpost.competitor_scan(3)",
  'outpost.recall_memory("positioning")',
];

type Segment = { text: string; kind?: "bold" | "num" };

const ANSWER: Segment[][] = [
  [
    { text: "Your Dec 9 decision to lead with " },
    { text: "regression safety", kind: "bold" },
    { text: " still holds — none of your three competitors own it. Three openings:" },
  ],
  [
    { text: "01 ", kind: "num" },
    { text: "Incident-triggered buyers.", kind: "bold" },
    {
      text: " Gaugeline’s free tier pulls hobbyists; teams after a production failure are unclaimed.",
    },
  ],
  [
    { text: "02 ", kind: "num" },
    { text: "Weekly shippers.", kind: "bold" },
    { text: " Frame evals as release hygiene for CTOs." },
  ],
  [
    { text: "03 ", kind: "num" },
    { text: "Regulated teams.", kind: "bold" },
    { text: " Evalbase skips audit trails; lead with traceable sign-off." },
  ],
];

const TOTAL = ANSWER.flat().reduce((sum, segment) => sum + segment.text.length, 0);

// Surface B: a Claude Desktop conversation. Plays once when scrolled into view:
// tool rows tick in, then the answer types, then it stops.
export function ClaudeWindow({ className }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [ticks, setTicks] = useState(0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setTicks(TOOLS.length);
      setTyped(TOTAL);
      return;
    }
    const timers: number[] = [];
    let interval = 0;
    TOOLS.forEach((_, i) => {
      timers.push(window.setTimeout(() => setTicks(i + 1), 450 * (i + 1)));
    });
    timers.push(
      window.setTimeout(
        () => {
          interval = window.setInterval(() => {
            setTyped((n) => {
              if (n + 4 >= TOTAL) window.clearInterval(interval);
              return Math.min(TOTAL, n + 4);
            });
          }, 24);
        },
        450 * TOOLS.length + 300,
      ),
    );
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.clearInterval(interval);
    };
  }, [inView]);

  let budget = typed;

  return (
    <div
      ref={ref}
      className={cn("flex flex-col overflow-hidden border border-ink bg-cream text-ink", className)}
    >
      <div className="flex items-center justify-between gap-4 border-b border-ink/20 px-4 py-2.5 font-mono text-[12px] leading-[16px]">
        <span className="text-ink/75">Claude Desktop</span>
        <span className="tracking-[0.08em] text-orange-deep uppercase">Outpost · MCP</span>
      </div>
      <div className="min-h-0 flex-1 p-4 sm:p-6">
        <UserBubble className="max-w-[520px] px-4 py-3 text-[15px] leading-[20px]">
          Analyze our positioning against our top competitors and identify three market
          opportunities.
        </UserBubble>
        <div className="mt-4 space-y-2">
          {TOOLS.map((tool, i) => (
            <ToolRow key={tool} name={tool} done={i < ticks} />
          ))}
        </div>
        <div className="mt-5 space-y-1.5 text-[14.5px] leading-[22px]">
          {ANSWER.map((paragraph, p) => (
            <p key={p}>
              {paragraph.map((segment, s) => {
                const shown = Math.max(0, Math.min(segment.text.length, budget));
                budget -= segment.text.length;
                return (
                  <span
                    key={s}
                    className={cn(
                      segment.kind === "bold" && "font-semibold",
                      segment.kind === "num" && "font-mono text-[13px] text-orange-deep",
                    )}
                  >
                    {segment.text.slice(0, shown)}
                    <span className="invisible">{segment.text.slice(shown)}</span>
                  </span>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
