# Outpost Waitlist Landing Page

Build the Outpost waitlist landing page as a single responsive page that matches the attached design PDF exactly.
Its only goals are to explain what Outpost is and to collect waitlist emails.
Stack: React 18 + Vite + TypeScript + Tailwind CSS. No Next.js, no UI kit. Single-page app, no router. One component
per section in src/sections/, shared pieces in src/components/.
Fonts: Inter, Inter Display (headings), JetBrains Mono (labels) via @fontsource packages imported in main.tsx.
Tokens: use the colour, type and spacing values on the Design system page as Tailwind theme tokens. No border-radius
anywhere.
Sections, in order: Hero, What is Outpost, Capabilities, How it works, Join the waitlist, Footer. Anchors: #what,
#how, #waitlist. Smooth scroll.
Signature details:
- <DitherField> canvas: blurred smooth core, Bayer 4×4 dithered square band at the edges, 7% grain. Props: blobs,
palette stops, cell size. Slow drift; off under prefers-reduced-motion.
- <EdgeScatter> canvas: corner-weighted random squares.
- <PixelButton : stepped-corner clip-path, orange and cream variants.
- <PixelMark> logo and 7×7 pixel icons as SVG with shape-rendering="crispEdges".
- Product mockups are real JSX components with fictional data (Lumen Labs), not images.
- <WaitlistForm source="hero|footer"> used twice. submitWaitlist(email) in src/lib/waitlist.ts: a stub that resolves
after 600ms, to be swapped for Formspree or Supabase. Inline email validation, loading state, success state in the
same box, duplicate submissions treated as success. Fire one waitlist_submit event with the source.
- Section entry animations with an IntersectionObserver hook (useInView). No animation library.
Responsive: 1440 design → 1024 (2-col grids collapse, hero stage scales) → 390 (one stacked window per mockup;
capabilities as grouped lists).
Accessibility: text contrast ≥ 4.5:1, visible 2px pink focus rings, semantic landmarks, form input has a real label
(visually hidden), decorative canvases aria-hidden, errors announced with aria-live.
Meta: title "Outpost: your GTM function, in one outpost", description from the hero copy, OG image 1200×630, favicon
from the pixel flag.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/d0e08d24-f738-4675-800f-003190c3e5da).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
