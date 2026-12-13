import { DitherField, type DitherBlob } from "@/components/DitherField";
import { Reveal } from "@/components/Reveal";
import { WaitlistForm } from "@/components/WaitlistForm";
import { ClaudeWindow } from "@/components/mockups/ClaudeWindow";
import { DashboardWindow } from "@/components/mockups/DashboardWindow";

const STAGE_BLOBS: DitherBlob[] = [
  { x: 0.5, y: 0.1, r: 0.34, strength: 0.75 },
  { x: 0.08, y: 0.75, r: 0.3, strength: 0.95 },
  { x: 0.95, y: 0.3, r: 0.28, strength: 0.9 },
  { x: 0.55, y: 0.95, r: 0.42, strength: 0.6 },
  { x: 0.2, y: 0.15, r: 0.22, strength: 0.45 },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="wrap pt-4 pb-16 md:pt-8 xl:pb-[88px]">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-6">
          <Reveal delay={60} className="flex flex-col">
            <h1
              id="hero-title"
              className="max-w-[820px] font-display text-h1-sm font-medium md:text-h1-md xl:text-h1-lg 2xl:text-h1"
            >
              Your entire GTM function. <span className="text-pink">One intelligent outpost.</span>
            </h1>
            <a
              href="#what"
              className="label-mono mt-8 hidden w-fit items-center gap-3 text-cream/75 transition-colors hover:text-cream xl:mt-auto xl:inline-flex"
            >
              Explore how it works
              <span aria-hidden="true">↓</span>
            </a>
          </Reveal>

          <Reveal delay={120} className="max-w-[560px] xl:pt-2">
            <p className="text-[19px] leading-[30px] text-cream/80">
              Outpost gives Claude the context, memory, and specialist capabilities to help your
              company understand its market, sharpen its positioning, and build repeatable
              distribution.
            </p>
            <div className="mt-7">
              <WaitlistForm source="hero" note="Early access invites go out in batches." />
            </div>
            <a
              href="#what"
              className="label-mono mt-5 inline-flex items-center gap-3 text-cream/75 transition-colors hover:text-cream xl:hidden"
            >
              Explore how it works
              <span aria-hidden="true">↓</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={180} className="mt-10 xl:mt-8">
          <div
            role="img"
            aria-label="Product preview with fictional data: the Outpost dashboard for Lumen Labs next to a Claude Desktop conversation that calls Outpost tools and answers with the company’s own positioning."
            className="relative overflow-hidden bg-ink-deep lg:aspect-video 2xl:aspect-[1240/700]"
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
        </Reveal>
      </div>
    </section>
  );
}
