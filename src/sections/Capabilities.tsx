import { useState } from "react";

import { PixelIcon, type PixelIconName } from "@/components/PixelIcon";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { SectionHeader } from "@/components/SectionHeader";
import { useReducedMotionPref } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

const SHARED = [
  "Company context",
  "ICP",
  "Competitors",
  "Brand voice",
  "Decisions",
  "Approved content",
  "Insights",
] as const;

type Shared = (typeof SHARED)[number];

type Capability = {
  num: string;
  title: string;
  body: string;
  icon: PixelIconName;
  uses: Shared[];
};

const LAYERS: { label: string; name: string; items: Capability[] }[] = [
  {
    label: "Layer A",
    name: "Understand",
    items: [
      {
        num: "01",
        title: "Market Intelligence & Customer Psychology",
        body: "Markets, pain points, purchase triggers and openings",
        icon: "search",
        uses: ["ICP", "Competitors", "Insights"],
      },
      {
        num: "02",
        title: "Positioning & Differentiation",
        body: "A distinct market position and a defensible edge",
        icon: "target",
        uses: ["Company context", "Competitors", "Decisions"],
      },
      {
        num: "08",
        title: "AI Product & Technical Literacy",
        body: "Enough depth to explain what your product actually does",
        icon: "chip",
        uses: ["Company context", "Insights"],
      },
    ],
  },
  {
    label: "Layer B",
    name: "Communicate",
    items: [
      {
        num: "03",
        title: "Technical Storytelling & Copywriting",
        body: "Complex products turned into clear, compelling language",
        icon: "quote",
        uses: ["Company context", "Brand voice", "Approved content"],
      },
      {
        num: "04",
        title: "Go-to-Market Strategy",
        body: "Launch plans, channel choices and distribution systems",
        icon: "launch",
        uses: ["Company context", "ICP", "Decisions"],
      },
      {
        num: "07",
        title: "Community & Ecosystem",
        body: "Communities, partnerships and distribution networks",
        icon: "network",
        uses: ["ICP", "Brand voice"],
      },
    ],
  },
  {
    label: "Layer C",
    name: "Grow & measure",
    items: [
      {
        num: "05",
        title: "Growth Marketing & Experimentation",
        body: "Experiments that improve acquisition and conversion",
        icon: "growth",
        uses: ["Decisions", "Insights"],
      },
      {
        num: "06",
        title: "B2B Sales & Revenue",
        body: "Marketing activity connected to pipeline and revenue",
        icon: "funnel",
        uses: ["Company context", "ICP"],
      },
      {
        num: "09",
        title: "Marketing Analytics & BI",
        body: "Adoption, acquisition, retention and business outcomes",
        icon: "chart",
        uses: ["Decisions", "Insights"],
      },
    ],
  },
];

const ALL_DISCIPLINES = LAYERS.flatMap((layer) => layer.items).sort(
  (a, b) => Number(a.num) - Number(b.num),
);

function MarqueeStrip() {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotionPref();

  return (
    <div
      aria-label="Nine marketing disciplines marquee"
      className="marquee-root relative overflow-hidden border-t border-b border-line bg-ink-deep py-4 text-cream"
    >
      <div className="flex items-center">
        <div
          className={cn("min-w-0 flex-1 overflow-hidden", reduced && "px-5 md:px-10")}
          style={
            reduced
              ? undefined
              : {
                  maskImage:
                    "linear-gradient(to right, transparent 0%, #000 6%, #000 94%, transparent 100%)",
                }
          }
        >
          {reduced ? (
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] tracking-[0.04em] text-cream/80">
              {ALL_DISCIPLINES.map((item) => (
                <li key={item.num} className="flex items-center gap-2 whitespace-nowrap">
                  <span aria-hidden="true" className="size-[5px] bg-pink" />
                  <span className="text-orange">{item.num}</span>
                  <span>{item.title}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="marquee-track" data-paused={paused ? "true" : "false"}>
              {[0, 1].map((dup) => (
                <ul
                  key={dup}
                  aria-hidden={dup === 1 || undefined}
                  className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[12px] tracking-[0.04em] text-cream/80"
                >
                  {ALL_DISCIPLINES.map((item) => (
                    <li key={`${dup}-${item.num}`} className="flex items-center gap-2.5 whitespace-nowrap">
                      <span aria-hidden="true" className="size-[5px] bg-pink" />
                      <span className="text-orange">{item.num}</span>
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          )}
        </div>

        {!reduced ? (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="mr-4 ml-3 shrink-0 cursor-pointer border border-line bg-ink px-2.5 py-1 font-mono text-[11px] leading-[14px] tracking-[0.04em] text-cream/80 transition-colors hover:border-cream/50 hover:text-cream md:mr-8"
          >
            {paused ? "Play" : "Pause"}
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function Capabilities() {
  const [active, setActive] = useState<Shared[]>([]);

  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="bg-cream text-ink">
      <div className="wrap py-20 lg:py-28 2xl:py-section">
        <SectionHeader
          tone="light"
          title={
            <span id="capabilities-title" className="block max-w-[640px]">
              Nine disciplines, one shared marketing memory
            </span>
          }
          body="Each discipline is a specialist. All nine read from the same company context and write back to the same memory, so research shapes positioning, and positioning shapes every post."
        />

        {/* A board, not cards: row-label column + three equal columns, 1px dividers. */}
        <div className="mt-10 border-b border-ink lg:mt-12">
          {LAYERS.map((layer) => (
            <div
              key={layer.name}
              className="grid border-t border-ink lg:grid-cols-[190px_minmax(0,1fr)]"
            >
              <Reveal className="py-6 md:border-b md:border-ink lg:border-b-0 lg:pr-6">
                <p className="label-mono text-[12px] text-ink/70">{layer.label}</p>
                <h3 className="mt-3 text-[22px] leading-[28px]">{layer.name}</h3>
              </Reveal>
              <ul className="grid md:grid-cols-3">
                {layer.items.map((item, itemIndex) => (
                  <Reveal
                    as="li"
                    key={item.num}
                    delay={60 + itemIndex * 55}
                    className="border-t border-ink/25 md:border-t-0 md:border-l md:border-ink md:first:border-l-0 lg:first:border-l"
                  >
                    <SpotlightCard
                      variant="light"
                      onMouseEnter={() => setActive(item.uses)}
                      onMouseLeave={() => setActive([])}
                      onFocus={() => setActive(item.uses)}
                      onBlur={() => setActive([])}
                      tabIndex={0}
                      className={cn(
                        "h-full px-0 py-6 outline-offset-[-2px] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] md:min-h-[216px] md:px-6",
                        "[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-cream-2",
                      )}
                    >
                      <div className="relative z-10">
                        <p className="font-mono text-[11px] leading-[14px] tracking-[0.08em] text-ink/70">
                          {item.num}
                        </p>
                        <PixelIcon
                          name={item.icon}
                          className="absolute top-0 right-1 size-9 md:-right-1 md:size-[44px]"
                        />
                        <h4 className="mt-5 max-w-[250px] pr-12 text-[20px] leading-[24px] md:mt-9 md:pr-0">
                          {item.title}
                        </h4>
                        <p className="mt-3 max-w-[250px] text-[16px] leading-[24px] text-ink/75">
                          {item.body}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Shared layer: everything reads and writes the same context. */}
        <div className="flex flex-wrap items-center gap-2.5 bg-ink px-5 py-5 md:px-6">
          <p className="label-mono mr-3 flex items-center gap-3 text-pink">
            <span aria-hidden="true" className="size-[7px] bg-pink" />
            Shared layer
          </p>
          <ul className="contents">
            {SHARED.map((chip) => {
              const on = active.includes(chip);
              return (
                <li
                  key={chip}
                  className={cn(
                    "flex items-center gap-2.5 px-3 py-2 font-mono text-[13px] leading-[16px] transition-[background-color,color,transform] duration-150",
                    on ? "bg-pink text-ink" : "bg-line text-cream",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-[5px]", on ? "bg-ink" : "bg-orange")}
                  />
                  {chip}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Slow looping marquee strip of the nine discipline names between Capabilities and How it works */}
      <MarqueeStrip />
    </section>
  );
}
