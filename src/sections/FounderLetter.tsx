import { Eyebrow } from "@/components/Eyebrow";
import { PixelButton } from "@/components/PixelButton";
import { Reveal } from "@/components/Reveal";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function FounderLetter() {
  return (
    <section id="founder" aria-labelledby="founder-title" className="bg-ink text-cream">
      <div className="wrap py-20 lg:py-28 2xl:py-section">
        <div className="mx-auto max-w-[660px]">
          <Reveal>
            <article className="border border-line bg-ink-2 p-7 sm:p-10 md:p-12">
              <Eyebrow>A note from the founder</Eyebrow>
              <h2
                id="founder-title"
                className="mt-6 font-display text-h2-sm font-medium md:text-h2-md"
              >
                Why I&apos;m building Outpost
              </h2>

              <p className="mt-8 text-body text-cream/85">Hi,</p>

              <div className="mt-6 space-y-6 text-body text-cream/85">
                <p>
                  Every time I wanted to plan a campaign strategy, run a campaign, or do any
                  marketing work with an AI tool, I had to gather information from many different
                  places and hand it to that tool first. That meant digging through docs and
                  pulling together context just to get started. And I had to repeat the whole
                  process every week.
                </p>
                <p>
                  The bottleneck was never creativity. It was memory. Every session started from
                  zero, with no memory of my product, my customers, the decisions I had made, or what
                  I had already tried.
                </p>
                <p>
                  So I&apos;m building Outpost. It gives Claude your company context, memory, and
                  specialist marketing capabilities, so the work starts from what you already know.
                  Setup takes about fifteen minutes, and memory builds from there as you work.
                </p>
                <p>
                  Outpost is still early, and early access invites go out in batches. I&apos;ll
                  share what I learn while building it on LinkedIn and X. If this is a problem you
                  run into too, you can join the waitlist below.
                </p>
              </div>

              <p className="mt-8 text-body text-cream">Swastik</p>

              <div className="mt-8 border-t border-line pt-6">
                <p className="font-display text-[20px] leading-[26px] font-medium text-cream">
                  Swastik Patel
                </p>
                <p className="mt-1 text-[15px] leading-[22px] text-cream/70">Founder, Outpost</p>
                <div className="mt-4 flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/swastik-patel-515b6138b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Swastik Patel on LinkedIn"
                    className="inline-flex min-h-9 min-w-9 items-center justify-center border border-line text-cream/75 transition-colors hover:border-cream/40 hover:text-cream"
                  >
                    <LinkedInIcon />
                  </a>
                  <a
                    href="https://x.com/_swastik0x"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Swastik Patel on X"
                    className="inline-flex min-h-9 min-w-9 items-center justify-center border border-line text-cream/75 transition-colors hover:border-cream/40 hover:text-cream"
                  >
                    <XIcon />
                  </a>
                </div>
              </div>

              <div className="mt-8">
                <PixelButton variant="cream" href="#waitlist">
                  Join the waitlist
                </PixelButton>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

