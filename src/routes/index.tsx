import { createFileRoute } from "@tanstack/react-router";

import { EdgeScatter } from "@/components/EdgeScatter";
import { SiteNav } from "@/components/SiteNav";
import { Capabilities } from "@/sections/Capabilities";
import { Footer } from "@/sections/Footer";
import { FounderLetter } from "@/sections/FounderLetter";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { JoinWaitlist } from "@/sections/JoinWaitlist";
import { WhatIsOutpost } from "@/sections/WhatIsOutpost";

const SITE_URL = (
  import.meta.env["VITE_SITE_URL"] || "https://outpost-lemon-nu.vercel.app"
).replace(/\/+$/, "");
const OG_IMAGE = SITE_URL ? `${SITE_URL}/og-image.jpg` : "/og-image.jpg";
const OG_IMAGE_ALT = "Outpost — Your entire GTM function. One intelligent outpost.";
const TITLE = "Outpost: your GTM function, in one outpost";
const DESCRIPTION =
  "Outpost gives Claude the context, memory, and specialist capabilities to help your company understand its market, sharpen its positioning, and build repeatable distribution.";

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
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      { property: "og:image:alt", content: OG_IMAGE_ALT },
      { name: "twitter:card", content: "summary" },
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
        <FounderLetter />
        <JoinWaitlist />
      </main>
      <Footer />
    </div>
  );
}
