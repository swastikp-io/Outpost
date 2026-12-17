import type { CSSProperties, ReactNode } from "react";

import { PixelButton } from "@/components/PixelButton";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ChatScreen,
  ConnectorScreen,
  ContextFormScreen,
  MemoryScreen,
} from "@/components/mockups/StepScreens";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const STEPS: { title: string; body: string; screen: ReactNode }[] = [
  {
    title: "Add your company context",
    body: "Fill in the one-liner, ICP, positioning and brand voice once",
    screen: <ContextFormScreen />,
  },
  {
    title: "Connect Claude Desktop",
    body: "Add Outpost as a remote MCP connector, one URL and one sign-in",
    screen: <ConnectorScreen />,
  },
  {
    title: "Ask Claude for marketing work",
    body: "Use plain language while Claude pulls your context before it answers",
    screen: <ChatScreen />,
  },
  {
    title: "Memory compounds",
    body: "Decisions and approved content are saved back so the next answer starts ahead",
    screen: <MemoryScreen />,
  },
];

function Step({ index, title, body, screen }: { index: number; title: string; body: string; screen: ReactNode }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const last = index === STEPS.length - 1;
  const delay = { "--reveal-delay": `${index * 140}ms` } as CSSProperties;

  return (
    <li ref={ref} className="grid grid-cols-[48px_minmax(0,1fr)] gap-x-4 md:block">
      {/* Track: numbered square, then the line that fills pink as the card appears. */}
      <div className="flex flex-col items-center md:mb-6 md:flex-row">
        <span
          className={cn(
            "flex size-12 shrink-0 items-center justify-center font-mono text-[17px] text-ink md:size-14",
            last ? "bg-pink" : "bg-cream",
          )}
        >
          <span className="sr-only">Step </span>0{index + 1}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "relative w-0.5 flex-1 bg-line md:-mr-6 md:h-0.5 md:w-auto",
            inView && "is-in",
            last && "md:mr-0",
          )}
        >
          <span className="track-fill absolute inset-0 bg-pink" style={delay} />
        </span>
      </div>

      <div
        className={cn("reveal mb-6 flex flex-col border border-line bg-ink-2 md:mb-0 xl:h-[520px]", inView && "is-in")}
        style={delay}
      >
        <div className="p-6">
          <h3 className="font-display text-[28px] leading-[32px] font-medium tracking-[-0.025em]">
            {title}
          </h3>
          <p className="mt-4 text-[17px] leading-[24px] text-cream/70">{body}</p>
        </div>
        <div
          aria-hidden="true"
          className="mt-auto ml-5 h-[280px] overflow-hidden border-t border-l border-line"
        >
          {screen}
        </div>
      </div>
    </li>
  );
}

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="bg-ink text-cream">
      <div className="wrap py-20 lg:py-28 2xl:py-section">
        <SectionHeader
          title={
            <span id="how-title">
              Four steps from setup to <span className="text-pink">compounding memory</span>
            </span>
          }
          body="Fifteen minutes of setup. After that, every conversation gets sharper than the last."
        />

        <ol className="mt-12 grid md:grid-cols-2 md:gap-x-6 md:gap-y-10 xl:grid-cols-4">
          {STEPS.map((step, i) => (
            <Step key={step.title} index={i} {...step} />
          ))}
        </ol>

        <Reveal className="mt-10">
          <PixelButton href="#waitlist">Join the waitlist</PixelButton>
        </Reveal>
      </div>
    </section>
  );
}
