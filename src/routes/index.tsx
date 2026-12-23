import { createFileRoute } from "@tanstack/react-router";

import { ConnectionDiagram } from "@/components/ConnectionDiagram";
import { PanelCrosshairs } from "@/components/Crosshair";
import { DotArt, type DotArtVariant } from "@/components/DotArt";
import { FeaturePanel, type FeatureItem } from "@/components/FeaturePanel";
import { HeroDiagram } from "@/components/HeroDiagram";
import { OutpostLockup } from "@/components/Mark";
import { SiteNav } from "@/components/SiteNav";
import { WaitlistForm } from "@/components/WaitlistForm";
import { WordmarkDots } from "@/components/WordmarkDots";

const SITE_URL = (
  import.meta.env["VITE_SITE_URL"] || "https://outpost-lemon-nu.vercel.app"
).replace(/\/+$/, "");
const OG_IMAGE = SITE_URL ? `${SITE_URL}/og-image.png` : "/og-image.png";
const OG_IMAGE_ALT = "Outpost — Stop re-explaining your company to Claude.";
const TITLE = "Outpost — Stop re-explaining your company to Claude.";
const DESCRIPTION =
  "Outpost gives Claude your company's context, memory and specialist marketing skills, so go-to-market work builds on itself.";

const LINKEDIN_URL = "https://www.linkedin.com/company/outpostgtm";

const AUDIENCES = [
  "AI startups",
  "B2B SaaS",
  "Developer tools",
  "Enterprise software",
  "AI applications",
] as const;

const CONTEXT_ITEMS: readonly FeatureItem[] = [
  { label: "Product and customers", art: "tower" },
  { label: "Competitors and positioning", art: "position" },
  { label: "Decisions and why", art: "decisions" },
];

const EXECUTION_ITEMS: readonly FeatureItem[] = [
  { label: "Research the market", art: "signal" },
  { label: "Draft in your voice", art: "voice" },
  { label: "Track the experiment", art: "steps" },
];

const CAPABILITIES = [
  {
    title: "Sharpen positioning",
    description:
      "Keep the current statement, the alternatives you weighed and the reason you chose.",
    label: "Positioning",
    rows: [
      { key: "Audience", value: "Support leads" },
      { key: "Alternative", value: "Shared inbox" },
      { key: "Status", value: "Approved" },
    ],
  },
  {
    title: "Follow competitors",
    description: "Put research next to the decisions it should change.",
    label: "Research",
    rows: [
      { key: "Pricing page", value: "Reviewed" },
      { key: "New launch", value: "To assess" },
      { key: "Messaging", value: "Changed" },
    ],
  },
  {
    title: "Learn from experiments",
    description: "Log what you tried and what happened.",
    label: "Experiments",
    rows: [
      { key: "Founder posts", value: "Running" },
      { key: "Demo page", value: "Learned" },
      { key: "Webinar", value: "Planned" },
    ],
  },
] as const;

const STEPS: readonly {
  title: string;
  description: string;
  art: DotArtVariant;
}[] = [
  {
    title: "1. Add your context",
    description: "Describe your product, customers and competitors.",
    art: "tower",
  },
  {
    title: "2. Connect Claude",
    description: "Link Outpost to Claude through MCP.",
    art: "signal",
  },
  {
    title: "3. Work and keep what you learn",
    description: "Approve what is worth remembering. It is there next time.",
    art: "steps",
  },
];

const FAQS = [
  {
    question: "Is Outpost available now?",
    answer: "Not yet. Join the waitlist and we will email you when access opens.",
  },
  {
    question: "Do I need to use Claude?",
    answer: "Yes. Outpost is built to work with Claude through MCP.",
  },
  {
    question: "Who is it for?",
    answer:
      "Founders and marketing, growth and product leads at AI startups and B2B SaaS companies.",
  },
  {
    question: "Does Outpost publish for me?",
    answer: "Approved content is stored in your library. It is not published anywhere for you.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      ...(SITE_URL ? [{ property: "og:url", content: `${SITE_URL}/` }] : []),
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE },
      ...(OG_IMAGE.startsWith("https://")
        ? [{ property: "og:image:secure_url", content: OG_IMAGE }]
        : []),
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: OG_IMAGE_ALT },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-charcoal text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-blue focus:bg-paper focus:px-4 focus:py-2 focus:font-sans focus:text-[14px] focus:text-ink"
      >
        Skip to content
      </a>

      {/* 1. Navigation */}
      <SiteNav />

      <main id="main-content" tabIndex={-1} className="outline-hidden">
        {/* 2. Hero */}
        <section id="hero" className="hero-dot-field pt-14 pb-16 text-paper md:pt-20 md:pb-20">
          <div className="outpost-container text-center">
            <h1 className="type-hero mx-auto max-w-[780px] text-paper">
              Stop re-explaining your company to Claude.
            </h1>

            <p className="type-body mx-auto mt-6 max-w-[560px] text-[#EDF2FF]">
              Outpost gives Claude your company's context, memory and specialist marketing skills,
              so go-to-market work builds on itself.
            </p>

            <div className="mx-auto mt-9 max-w-[540px]">
              <WaitlistForm source="hero" surface="blue" idPrefix="hero-waitlist" />
            </div>

            <p className="mt-4 font-sans text-[14px] leading-[20px] text-[#E5EEFF]">
              Built for AI startups and B2B SaaS teams. Currently in early development.
            </p>

            {/* Desktop/tablet flow diagram */}
            <div className="mt-12 hidden md:block">
              <HeroDiagram />
            </div>

            {/* Mobile tower drawing */}
            <div className="mt-10 flex justify-center md:hidden">
              <DotArt
                variant="tower"
                color="#FFFFFF"
                cellSize={6}
                className="h-auto max-w-[208px]"
              />
            </div>
          </div>
        </section>

        {/* 3. Audience strip */}
        <section aria-label="Who Outpost is built for" className="bg-charcoal pt-12 pb-6 md:pt-16">
          <div className="outpost-container">
            <p className="type-small text-paper">Built for lean go-to-market teams in</p>
            <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5">
              {AUDIENCES.map((item, idx) => (
                <li
                  key={item}
                  className={`flex min-h-[68px] items-center justify-center border border-rule bg-paper px-4 text-center font-sans text-[15px] leading-[20px] font-medium text-ink ${
                    idx === AUDIENCES.length - 1 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. Memory feature panels */}
        <section id="what-it-remembers" className="outpost-section scroll-mt-[72px] bg-charcoal">
          <div className="outpost-container">
            <h2 className="type-section max-w-[520px] text-paper">
              Memory for the work your company repeats.
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 lg:grid-cols-2">
              <FeaturePanel
                imageSrc="/images/dawn.jpg"
                imageAlt="Soft dawn horizon over dark hills"
                title="Context that stays put"
                caption="Record it once. Claude can draw on it in the next conversation and the one after."
                captionTone="mist"
                items={CONTEXT_ITEMS}
                groupId="feature-context"
              />
              <FeaturePanel
                imageSrc="/images/noon.jpg"
                imageAlt="Bright noon sky over distant green ridges"
                title="From strategy to execution"
                caption="Specialist workflows start from the same record, so campaigns follow the positioning you agreed."
                captionTone="warm"
                items={EXECUTION_ITEMS}
                groupId="feature-execution"
              />
            </div>
          </div>
        </section>

        {/* 5. Capabilities on morning wash */}
        <section className="morning-wash outpost-section">
          <div className="outpost-container">
            <h2 className="type-section text-ink">What your team can do with it</h2>

            <div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 lg:grid-cols-3">
              {CAPABILITIES.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col border border-rule bg-paper p-7 sm:p-8"
                >
                  <h3 className="type-card-title text-ink">{card.title}</h3>
                  <p className="type-small mt-3 text-slate">{card.description}</p>

                  <div className="mt-auto pt-8">
                    <div className="border border-rule bg-paper">
                      <div className="flex items-center justify-between border-b border-rule bg-mist px-4 py-2.5">
                        <span className="inline-flex items-center gap-2 font-sans text-[13px] font-medium text-blue">
                          <span aria-hidden="true" className="inline-block size-2 bg-blue" />
                          {card.label}
                        </span>
                        <span className="font-sans text-[12px] text-slate">Example data</span>
                      </div>

                      <dl className="divide-y divide-rule px-4">
                        {card.rows.map((row) => (
                          <div
                            key={row.key}
                            className="flex items-center justify-between gap-4 py-3 font-sans text-[14px] leading-[20px]"
                          >
                            <dt className="text-slate">{row.key}</dt>
                            <dd className="font-medium text-ink">{row.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. One record, two places to work */}
        <section className="outpost-section bg-charcoal">
          <div className="outpost-container">
            <h2 className="type-section text-paper">One record, two places to work</h2>
            <p className="type-body mt-3 text-rule">
              Manage it in the Outpost dashboard. Use it in Claude.
            </p>

            <div className="mt-10 md:mt-12">
              <ConnectionDiagram />
            </div>
          </div>
        </section>

        {/* 7. Three steps */}
        <section id="how-it-works" className="outpost-section scroll-mt-[72px] bg-charcoal pt-0">
          <div className="outpost-container">
            <h2 className="type-section text-paper">
              Three steps to a Claude that knows your company
            </h2>

            <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
              {STEPS.map((step) => (
                <li
                  key={step.title}
                  className="flex flex-col border border-rule bg-paper p-7 sm:p-8"
                >
                  <div className="flex h-[176px] items-center justify-center">
                    <DotArt
                      variant={step.art}
                      color="#1450DC"
                      cellSize={5.5}
                      className="h-auto max-w-[178px]"
                    />
                  </div>
                  <div className="mt-6 border-t border-rule pt-5">
                    <h3 className="font-sans text-[18px] leading-[26px] font-semibold text-ink">
                      {step.title}
                    </h3>
                    <p className="type-small mt-2 text-slate">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. FAQ */}
        <section
          id="faq"
          className="outpost-section scroll-mt-[72px] border-t border-rule/20 bg-charcoal"
        >
          <div className="outpost-container">
            <h2 className="type-section text-paper">Questions</h2>

            <dl className="mt-10 border-t border-rule/20 md:mt-12">
              {FAQS.map((item) => (
                <div
                  key={item.question}
                  className="grid grid-cols-1 gap-2 border-b border-rule/20 py-7 md:grid-cols-12 md:items-baseline md:gap-6 md:py-8"
                >
                  <dt className="font-serif text-[24px] leading-[30px] font-normal text-paper md:col-span-5">
                    {item.question}
                  </dt>
                  <dd className="type-small text-rule md:col-span-7 md:text-[16px] md:leading-[26px]">
                    {item.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 10. Closing panel on dusk.jpg */}
        <section
          id="waitlist"
          className="relative scroll-mt-[72px] overflow-hidden p-5 sm:p-10 md:p-12"
        >
          <img
            src="/images/dusk.jpg"
            alt="Quiet dusk horizon over layered mountain silhouettes"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="outpost-container relative">
            <div className="relative bg-paper px-6 py-16 text-center sm:px-12 sm:py-24 md:py-28">
              <PanelCrosshairs />

              <h2 className="type-display mx-auto max-w-[820px] text-balance text-ink">
                <span className="md:whitespace-nowrap">Your next campaign should</span>{" "}
                <span className="block text-slate md:whitespace-nowrap">
                  remember the last one.
                </span>
              </h2>

              <p className="type-body mx-auto mt-5 max-w-[460px] text-slate">
                Join the waitlist for early access to Outpost.
              </p>

              <div className="mx-auto mt-8 max-w-[540px]">
                <WaitlistForm source="footer" surface="light" idPrefix="closing-waitlist" />
              </div>

              <p className="mt-4 font-sans text-[14px] leading-[20px] text-slate">
                We use your email only to tell you about Outpost access.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer */}
      <footer className="flex min-h-[calc(100svh-72px)] flex-col justify-between bg-paper">
        <div className="outpost-container flex flex-1 flex-col justify-center py-16 md:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-5">
              <a
                href="#top"
                aria-label="Outpost home"
                className="inline-flex min-h-[44px] items-center"
              >
                <OutpostLockup tone="light" />
              </a>
              <p className="type-small mt-3 max-w-[260px] text-slate">
                Company context and memory for go-to-market work in Claude.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 md:col-span-7 md:justify-end">
              <nav aria-label="Page">
                <p className="font-sans text-[14px] font-normal text-slate">Page</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href="#how-it-works"
                      className="inline-flex min-h-[44px] items-center font-sans text-[15px] text-ink hover:text-blue md:min-h-0"
                    >
                      How it works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#what-it-remembers"
                      className="inline-flex min-h-[44px] items-center font-sans text-[15px] text-ink hover:text-blue md:min-h-0"
                    >
                      What it remembers
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="inline-flex min-h-[44px] items-center font-sans text-[15px] text-ink hover:text-blue md:min-h-0"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Connect">
                <p className="font-sans text-[14px] font-normal text-slate">Connect</p>
                <ul className="mt-3 space-y-2">
                  <li>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] text-ink hover:text-blue md:min-h-0"
                    >
                      <span>LinkedIn</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <div className="border-t border-rule px-5 py-14 md:py-20">
          <WordmarkDots />
        </div>
      </footer>
    </div>
  );
}
