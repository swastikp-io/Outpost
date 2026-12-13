import { createFileRoute } from "@tanstack/react-router";

import { EdgeScatter } from "@/components/EdgeScatter";
import { SiteNav } from "@/components/SiteNav";
import { Capabilities } from "@/sections/Capabilities";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { JoinWaitlist } from "@/sections/JoinWaitlist";
import { WhatIsOutpost } from "@/sections/WhatIsOutpost";

const TITLE = "Outpost: your GTM function, in one outpost";
const DESCRIPTION =
  "Outpost gives Claude the context, memory, and specialist capabilities to help your company understand its market, sharpen its positioning, and build repeatable distribution.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "/og-image.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-ink text-cream">
      <EdgeScatter
        corner="tr"
        className="pointer-events-none absolute top-0 right-0 z-0 h-[76px] w-[180px] sm:h-[110px] sm:w-[240px] lg:h-[130px] lg:w-[280px]"
      />
      <SiteNav />
      <main>
        <Hero />
        <WhatIsOutpost />
        <Capabilities />
        <HowItWorks />
        <JoinWaitlist />
      </main>
      <Footer />
    </div>
  );
}
