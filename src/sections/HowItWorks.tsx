import { m, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";

import { PixelButton } from "@/components/PixelButton";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import {
  ChatScreen,
  ConnectorScreen,
  ContextFormScreen,
  MemoryScreen,
} from "@/components/mockups/StepScreens";
import { useReducedMotionPref } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    title: "Add your company context",
    body: "Fill in the one-liner, ICP, positioning and brand voice once",
    renderScreen: (active: boolean) => <ContextFormScreen active={active} />,
  },
  {
    title: "Connect Claude Desktop",
    body: "Add Outpost as a remote MCP connector, one URL and one sign-in",
    renderScreen: (active: boolean) => <ConnectorScreen active={active} />,
  },
  {
    title: "Ask Claude for marketing work",
    body: "Use plain language while Claude pulls your context before it answers",
    renderScreen: (active: boolean) => <ChatScreen active={active} />,
  },
  {
    title: "Memory compounds",
    body: "Decisions and approved content are saved back so the next answer starts ahead",
    renderScreen: (active: boolean) => <MemoryScreen active={active} />,
  },
] as const;

export function HowItWorks() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 68%", "end 72%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(latest * STEPS.length)));
    setActiveIndex(idx);
  });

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

        {/* Desktop (lg+): scroll-driven vertical timeline */}
        <div ref={timelineRef} className="relative mt-14 hidden lg:block">
          {/* Background track + scroll-linked vertical progress fill */}
          <div
            aria-hidden="true"
            className="absolute top-7 bottom-7 left-[27px] w-[2px] bg-line"
          >
            <m.div
              style={{
                scaleY: reduced ? 1 : smoothScaleY,
                transformOrigin: "top center",
              }}
              className="h-full w-full bg-pink"
            />
          </div>

          <ol className="space-y-8">
            {STEPS.map((step, i) => {
              const isActive = reduced || i === activeIndex;
              const isCompleted = reduced || i <= activeIndex;
              const last = i === STEPS.length - 1;

              return (
                <li
                  key={step.title}
                  className="grid grid-cols-[56px_minmax(0,1fr)] items-start gap-8"
                >
                  <div className="relative z-10 flex justify-center">
                    <span
                      className={cn(
                        "flex size-14 shrink-0 items-center justify-center font-mono text-[17px] transition-[background-color,color,transform] duration-300",
                        isActive
                          ? "scale-105 bg-pink text-ink"
                          : isCompleted
                            ? last
                              ? "bg-pink text-ink"
                              : "bg-cream text-ink"
                            : "border border-line bg-ink-2 text-cream/65",
                      )}
                    >
                      <span className="sr-only">Step </span>0{i + 1}
                    </span>
                  </div>

                  <m.div
                    animate={
                      reduced
                        ? { opacity: 1, scale: 1 }
                        : {
                            opacity: isActive ? 1 : i < activeIndex ? 0.72 : 0.56,
                            scale: isActive ? 1.012 : 0.99,
                          }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: "left center" }}
                    onMouseEnter={() => setActiveIndex(i)}
                    className={cn(
                      "grid grid-cols-[minmax(0,1fr)_minmax(0,380px)] items-stretch border bg-ink-2 transition-colors duration-300",
                      isActive ? "border-pink/75" : "border-line",
                    )}
                  >
                    <div className="flex flex-col justify-center p-8">
                      <h3 className="font-display text-[30px] leading-[34px] font-medium tracking-[-0.025em]">
                        {step.title}
                      </h3>
                      <p className="mt-4 max-w-[440px] text-[18px] leading-[26px] text-cream/75">
                        {step.body}
                      </p>
                    </div>
                    <div
                      aria-hidden="true"
                      className="min-h-[250px] overflow-hidden border-l border-line"
                    >
                      {step.renderScreen(isActive)}
                    </div>
                  </m.div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile / tablet (< lg): clean stacked reveals */}
        <ol className="mt-12 space-y-6 lg:hidden">
          {STEPS.map((step, i) => {
            const last = i === STEPS.length - 1;
            return (
              <Reveal as="li" key={step.title} delay={i * 70}>
                <div className="grid grid-cols-[44px_minmax(0,1fr)] gap-x-4">
                  <div className="flex flex-col items-center">
                    <span
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center font-mono text-[15px] text-ink",
                        last ? "bg-pink" : "bg-cream",
                      )}
                    >
                      <span className="sr-only">Step </span>0{i + 1}
                    </span>
                    {!last ? (
                      <span aria-hidden="true" className="mt-2 w-[2px] flex-1 bg-line" />
                    ) : null}
                  </div>
                  <div className="flex flex-col border border-line bg-ink-2">
                    <div className="p-5">
                      <h3 className="font-display text-[24px] leading-[28px] font-medium tracking-[-0.02em]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[16px] leading-[24px] text-cream/70">{step.body}</p>
                    </div>
                    <div
                      aria-hidden="true"
                      className="h-[240px] overflow-hidden border-t border-line"
                    >
                      {step.renderScreen(true)}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal className="mt-12">
          <PixelButton href="#waitlist">Join the waitlist</PixelButton>
        </Reveal>
      </div>
    </section>
  );
}
