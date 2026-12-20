import { m } from "motion/react";

import { MemoryItem, MockChip, MockField, MockLabel, ToolRow, UserBubble } from "./parts";
import { useReducedMotionPref } from "@/hooks/useInView";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Mini screens for How it works. Same pieces as the hero windows, fictional Lumen Labs data.
// Each screen animates smoothly when `active` becomes true (falls back to static under reduced motion).

export function ContextFormScreen({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotionPref();
  const anim = (delay: number) =>
    reduced
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0.35, y: 8 },
          animate: active ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 6 },
          transition: { duration: 0.4, delay: active ? delay : 0, ease: EASE },
        };

  return (
    <div className="h-full space-y-4 bg-ink-deep p-4">
      <m.div {...anim(0)}>
        <MockField label="One-liner">
          Evaluation infrastructure for AI teams who ship weekly.
        </MockField>
      </m.div>
      <m.div {...anim(0.12)}>
        <MockField label="ICP">Heads of ML, Series A–C</MockField>
      </m.div>
      <m.div {...anim(0.24)}>
        <MockLabel>Brand voice</MockLabel>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {["Direct", "Technical", "Dry"].map((chip, i) => (
            <m.span
              key={chip}
              initial={reduced ? false : { opacity: 0.4, scale: 0.92 }}
              animate={active || reduced ? { opacity: 1, scale: 1 } : { opacity: 0.45, scale: 0.94 }}
              transition={{ duration: 0.3, delay: reduced || !active ? 0 : 0.3 + i * 0.08, ease: EASE }}
            >
              <MockChip>{chip}</MockChip>
            </m.span>
          ))}
        </div>
      </m.div>
    </div>
  );
}

export function ConnectorScreen({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotionPref();
  const anim = (delay: number) =>
    reduced
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0.35, y: 6 },
          animate: active ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 4 },
          transition: { duration: 0.38, delay: active ? delay : 0, ease: EASE },
        };

  return (
    <div className="h-full space-y-4 bg-ink-deep p-4">
      <m.div {...anim(0)}>
        <MockField label="Add connector">Outpost</MockField>
      </m.div>
      {/* Placeholder endpoint: swap in the real MCP URL before launch. */}
      <m.div {...anim(0.12)}>
        <MockField label="Remote MCP URL" highlight mono>
          https://mcp.outpost.app
        </MockField>
      </m.div>
      <m.div
        animate={
          reduced || !active
            ? { scale: 1 }
            : { scale: [1, 0.96, 1] }
        }
        transition={{ duration: 0.36, delay: 0.28, ease: EASE }}
        className="relative inline-flex h-10 items-center gap-4 px-5 text-[15px] font-medium text-ink"
      >
        <span className="clip-step absolute inset-0 bg-orange" />
        <span className="relative">Connect</span>
        <span className="relative size-[7px] bg-ink" />
      </m.div>
      <m.p
        initial={reduced ? false : { opacity: 0.25, x: -6 }}
        animate={active || reduced ? { opacity: 1, x: 0 } : { opacity: 0.35, x: -4 }}
        transition={{ duration: 0.35, delay: reduced || !active ? 0 : 0.46, ease: EASE }}
        className="flex items-center gap-2 font-mono text-[12px] leading-[16px] text-mint"
      >
        <span className="size-[7px] bg-mint" />
        Connected · 9 capabilities
      </m.p>
    </div>
  );
}

export function ChatScreen({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotionPref();
  return (
    <div className="h-full space-y-3.5 bg-cream p-4 text-ink">
      <m.div
        initial={reduced ? false : { opacity: 0.35, y: 10, scale: 0.97 }}
        animate={
          active || reduced
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0.45, y: 6, scale: 0.98 }
        }
        transition={{ duration: 0.38, ease: EASE }}
      >
        <UserBubble className="max-w-[210px]">
          Draft three LinkedIn posts for our regression-safety angle.
        </UserBubble>
      </m.div>
      <m.div
        initial={reduced ? false : { opacity: 0.35, y: 6 }}
        animate={active || reduced ? { opacity: 1, y: 0 } : { opacity: 0.45, y: 4 }}
        transition={{ duration: 0.35, delay: reduced || !active ? 0 : 0.16, ease: EASE }}
      >
        <ToolRow name="outpost.get_company_context" done={active || reduced} active={!reduced && !active} />
      </m.div>
      <m.p
        initial={reduced ? false : { opacity: 0.2, y: 6 }}
        animate={active || reduced ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 4 }}
        transition={{ duration: 0.42, delay: reduced || !active ? 0 : 0.3, ease: EASE }}
        className="text-[14px] leading-[20px]"
      >
        Here are three drafts in your voice, built on your Dec 9 positioning decision…
      </m.p>
    </div>
  );
}

export function MemoryScreen({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotionPref();
  const itemAnim = (delay: number) =>
    reduced
      ? { initial: false, animate: { opacity: 1, x: 0 } }
      : {
          initial: { opacity: 0.35, x: -10 },
          animate: active ? { opacity: 1, x: 0 } : { opacity: 0.45, x: -6 },
          transition: { duration: 0.38, delay: active ? delay : 0, ease: EASE },
        };

  return (
    <div className="h-full space-y-2.5 bg-ink-deep p-4">
      <MockLabel className="pb-1">Marketing memory</MockLabel>
      <m.div {...itemAnim(0.05)}>
        <MemoryItem accent>Decided: lead with “regression safety”.</MemoryItem>
      </m.div>
      <m.div {...itemAnim(0.18)}>
        <MemoryItem>Approved: LinkedIn series, 4 posts for CTOs.</MemoryItem>
      </m.div>
      <m.p
        initial={reduced ? false : { opacity: 0.3, scaleX: 0.92 }}
        animate={active || reduced ? { opacity: 1, scaleX: 1 } : { opacity: 0.4, scaleX: 0.96 }}
        transition={{ duration: 0.38, delay: reduced || !active ? 0 : 0.34, ease: EASE }}
        style={{ transformOrigin: "left center" }}
        className="flex items-center gap-2.5 bg-pink px-3 py-2.5 font-mono text-[11px] leading-[14px] tracking-[0.08em] text-ink uppercase"
      >
        <span className="size-[6px] bg-ink" />
        Memory saved
      </m.p>
    </div>
  );
}
