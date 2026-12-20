import { useEffect, useMemo, useRef, useState } from "react";

import { ToolRow, UserBubble } from "./parts";
import { useInView, useReducedMotionPref } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const USER_MESSAGE =
  "Analyze our positioning against our top competitors and identify three market opportunities.";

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

type WordToken = { word: string; space: string; kind?: "bold" | "num" };

function tokenizeParagraph(segments: Segment[]): WordToken[] {
  const tokens: WordToken[] = [];
  for (const seg of segments) {
    const parts = seg.text.match(/(\S+)(\s*)/g) ?? [];
    for (const part of parts) {
      const trimmed = part.trimEnd();
      const space = part.slice(trimmed.length);
      tokens.push(seg.kind ? { word: trimmed, space, kind: seg.kind } : { word: trimmed, space });
    }
  }
  return tokens;
}

const TOKENIZED_ANSWER = ANSWER.map(tokenizeParagraph);
const TOTAL_WORDS = TOKENIZED_ANSWER.reduce((sum, p) => sum + p.length, 0);

// Surface B: Claude Desktop conversation.
// Looped, in-view-triggered sequence that pauses off-screen:
// 1) User message types out
// 2) Tool-call chips appear one by one with a spinner resolving into a check
// 3) Answer streams in word by word
// Pre-reserves final height via invisible trailing text so CLS stays 0.
export function ClaudeWindow({ className }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25, once: false });
  const reduced = useReducedMotionPref();
  const [runId, setRunId] = useState(0);

  const [userChars, setUserChars] = useState(0);
  const [activeTool, setActiveTool] = useState(-1);
  const [doneTools, setDoneTools] = useState(0);
  const [shownWords, setShownWords] = useState(0);
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const loopTimerRef = useRef<number>(0);

  const finalState = useMemo(
    () => ({
      userChars: USER_MESSAGE.length,
      activeTool: TOOLS.length,
      doneTools: TOOLS.length,
      shownWords: TOTAL_WORDS,
    }),
    [],
  );

  useEffect(() => {
    if (reduced) {
      setUserChars(finalState.userChars);
      setActiveTool(finalState.activeTool);
      setDoneTools(finalState.doneTools);
      setShownWords(finalState.shownWords);
      setPhase("done");
      return;
    }

    if (!inView) {
      // Pause off-screen by clearing all scheduled timers.
      return;
    }

    let cancelled = false;
    const timers: number[] = [];
    const intervals: number[] = [];

    const clearAll = () => {
      timers.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      if (loopTimerRef.current) window.clearTimeout(loopTimerRef.current);
    };

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
      timers.push(id);
    };

    // Reset sequence
    setPhase("playing");
    setUserChars(0);
    setActiveTool(-1);
    setDoneTools(0);
    setShownWords(0);

    // Phase 1: type user message (~900ms)
    let c = 0;
    const userInterval = window.setInterval(() => {
      if (cancelled) return;
      c = Math.min(USER_MESSAGE.length, c + 3);
      setUserChars(c);
      if (c >= USER_MESSAGE.length) {
        window.clearInterval(userInterval);
      }
    }, 26);
    intervals.push(userInterval);

    const toolsStart = 950;
    const toolStep = 620;

    // Phase 2: tool chips appear with spinner resolving to check
    TOOLS.forEach((_, idx) => {
      schedule(() => {
        setActiveTool(idx);
      }, toolsStart + idx * toolStep);

      schedule(() => {
        setDoneTools(idx + 1);
      }, toolsStart + idx * toolStep + 420);
    });

    // Phase 3: stream answer word by word
    const answerStart = toolsStart + TOOLS.length * toolStep + 180;
    schedule(() => {
      let w = 0;
      const wordInterval = window.setInterval(() => {
        if (cancelled) return;
        w = Math.min(TOTAL_WORDS, w + 1);
        setShownWords(w);
        if (w >= TOTAL_WORDS) {
          window.clearInterval(wordInterval);
          setPhase("done");
          // Hold, then loop cleanly while still in view
          loopTimerRef.current = window.setTimeout(() => {
            if (!cancelled) setRunId((r) => r + 1);
          }, 3600);
        }
      }, 48);
      intervals.push(wordInterval);
    }, answerStart);

    return () => {
      cancelled = true;
      clearAll();
    };
  }, [inView, reduced, runId, finalState]);

  function handleReplay() {
    if (reduced) return;
    setRunId((r) => r + 1);
  }

  let wordBudget = shownWords;

  return (
    <div
      ref={ref}
      className={cn("flex flex-col overflow-hidden border border-ink bg-cream text-ink", className)}
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/20 px-4 py-2 font-mono text-[12px] leading-[16px]">
        <span className="text-ink/75">Claude Desktop</span>
        <div className="flex items-center gap-3">
          {!reduced ? (
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Replay Claude Desktop demo"
              className="cursor-pointer border border-ink/25 px-2 py-0.5 font-mono text-[11px] leading-[14px] tracking-[0.04em] text-ink/80 transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              {phase === "playing" ? "↻ Replay" : "Replay"}
            </button>
          ) : null}
          <span className="tracking-[0.08em] text-orange-deep uppercase">Outpost · MCP</span>
        </div>
      </div>

      <div className="min-h-0 flex-1 p-4 sm:p-6">
        <UserBubble className="max-w-[520px] px-4 py-3 text-[15px] leading-[20px]">
          <span>{USER_MESSAGE.slice(0, userChars)}</span>
          <span aria-hidden="true" className="invisible">
            {USER_MESSAGE.slice(userChars)}
          </span>
        </UserBubble>

        <div className="mt-4 space-y-2">
          {TOOLS.map((tool, i) => (
            <ToolRow
              key={tool}
              name={tool}
              active={i <= activeTool && i >= doneTools}
              done={i < doneTools}
            />
          ))}
        </div>

        <div className="mt-5 space-y-1.5 text-[14.5px] leading-[22px]">
          {TOKENIZED_ANSWER.map((tokens, p) => (
            <p key={p}>
              {tokens.map((tok, t) => {
                const visible = wordBudget > 0;
                wordBudget -= 1;
                return (
                  <span
                    key={t}
                    className={cn(
                      "transition-opacity duration-150",
                      visible ? "opacity-100" : "opacity-0",
                      tok.kind === "bold" && "font-semibold",
                      tok.kind === "num" && "font-mono text-[13px] text-orange-deep",
                    )}
                    aria-hidden={!visible || undefined}
                  >
                    {tok.word}
                    {tok.space}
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
